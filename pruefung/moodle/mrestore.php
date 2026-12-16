<?php
// Aufruf: php mrestore.php <datei.mbz> <adding|deleting|new> [courseid]
define('CLI_SCRIPT', true);
require('/tmp/moodlesrc/m405/config.php');
require_once($CFG->dirroot.'/backup/util/includes/restore_includes.php');
require_once($CFG->dirroot.'/course/lib.php');
require_once($CFG->dirroot.'/course/modlib.php');
$file = $argv[1]; $mode = $argv[2]; $courseid = $argv[3] ?? 0;
$admin = get_admin(); \core\session\manager::set_user($admin);
if ($mode === 'prepare') {
  // bestehender Kurs mit eigenem Material
  $c = create_course((object)['fullname' => 'WI WG12a (bestehend)', 'shortname' => 'wg12a-alt-'.time(), 'category' => 1, 'format' => 'topics', 'numsections' => 3]);
  foreach ([1 => 'Altes Thema A', 2 => 'Altes Thema B'] as $n => $name) { $s = $DB->get_record('course_sections', ['course' => $c->id, 'section' => $n]); $DB->set_field('course_sections', 'name', $name, ['id' => $s->id]); }
  require_once($CFG->libdir.'/testing/generator/lib.php');
  $gen = new testing_data_generator();
  $gen->create_module('page', ['course' => $c->id, 'section' => 1, 'name' => 'Altes Arbeitsblatt']);
  $gen->create_module('page', ['course' => $c->id, 'section' => 2, 'name' => 'Alte Übung']);
  rebuild_course_cache($c->id, true);
  echo "Kurs $c->id angelegt\n"; exit;
}
$tmp = 'mbz_'.time();
$dir = make_backup_temp_directory($tmp);
get_file_packer('application/vnd.moodle.backup')->extract_to_pathname($file, $dir);
if ($mode === 'new') {
  $courseid = restore_dbops::create_new_course('ByteBach neu', 'bytebach-neu-'.time(), 1);
  $target = backup::TARGET_NEW_COURSE;
} else {
  $target = $mode === 'deleting' ? backup::TARGET_EXISTING_DELETING : backup::TARGET_EXISTING_ADDING;
}
$rc = new restore_controller($tmp, $courseid, backup::INTERACTIVE_NO, backup::MODE_GENERAL, $admin->id, $target);
if ($mode === 'deleting') { restore_dbops::delete_course_content($courseid, ['keep_roles_and_enrolments' => 1, 'keep_groups_and_groupings' => 1]); }
if (!$rc->execute_precheck()) { print_r($rc->get_precheck_results()); }
$w = $rc->get_precheck_results(); if (!empty($w)) { echo "Hinweise: "; print_r($w); }
$rc->execute_plan(); $rc->destroy();
rebuild_course_cache($courseid, true);
echo "Wiederhergestellt in Kurs $courseid ($mode)\n";
foreach ($DB->get_records('course_sections', ['course' => $courseid], 'section') as $s) {
  $mods = [];
  foreach (array_filter(explode(',', $s->sequence)) as $cmid) { $cm = $DB->get_record('course_modules', ['id' => $cmid]); $m = $DB->get_field('modules', 'name', ['id' => $cm->module]); $n = $DB->get_field($m, 'name', ['id' => $cm->instance]); $mods[] = "$n [$m, ".($cm->visible ? 'sichtbar' : 'verborgen')."]"; }
  echo "  Abschnitt {$s->section}: ".($s->name ?? '(ohne Namen)')." → ".implode('; ', $mods)."\n";
}
