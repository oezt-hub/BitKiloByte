<?php
define('CLI_SCRIPT', true);
require('/tmp/moodlesrc/m405/config.php');
require_once($CFG->dirroot.'/user/lib.php');
require_once($CFG->dirroot.'/course/lib.php');
require_once($CFG->dirroot.'/lib/enrollib.php');
$courseid = (int)$argv[1];
\core\session\manager::set_user(get_admin());
foreach (['schueler1' => ['Lea', 'Muster'], 'lehrer1' => ['Tom', 'Lehrkraft']] as $un => $nm) {
  if (!$u = $DB->get_record('user', ['username' => $un])) {
    $id = user_create_user(['username' => $un, 'password' => 'Test123!', 'firstname' => $nm[0], 'lastname' => $nm[1], 'email' => "$un@example.org", 'auth' => 'manual', 'confirmed' => 1, 'mnethostid' => $CFG->mnet_localhost_id], true, false);
    $u = $DB->get_record('user', ['id' => $id]);
  }
  $role = $un === 'lehrer1' ? 'editingteacher' : 'student';
  $roleid = $DB->get_field('role', 'id', ['shortname' => $role]);
  $inst = $DB->get_record('enrol', ['courseid' => $courseid, 'enrol' => 'manual']);
  if (!$inst) { $plugin = enrol_get_plugin('manual'); $plugin->add_instance(get_course($courseid)); $inst = $DB->get_record('enrol', ['courseid' => $courseid, 'enrol' => 'manual']); }
  enrol_get_plugin('manual')->enrol_user($inst, $u->id, $roleid);
  echo "$un id={$u->id} als $role\n";
}
if (!empty($argv[2])) { foreach (explode(',', $argv[2]) as $cmid) { set_coursemodule_visible((int)$cmid, 1); } echo "sichtbar: {$argv[2]}\n"; }
