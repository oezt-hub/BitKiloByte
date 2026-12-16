<?php
define('CLI_SCRIPT', true);
require('/tmp/moodlesrc/m405/config.php');
require_once($CFG->dirroot.'/mod/scorm/locallib.php');
require_once($CFG->dirroot.'/mod/scorm/datamodels/scormlib.php');
$xmltext = file_get_contents($argv[1]);
$xmltext = preg_replace('/&(?!\w{2,6};)/', '&amp;', $xmltext);
$objxml = new xml2Array();
$manifests = $objxml->parse($xmltext);
$scoes = new stdClass(); $scoes->version = '';
$scoes = scorm_get_manifest($manifests, $scoes);
$standard = array('parent', 'identifier', 'launch', 'scormtype', 'title');
$out = [];
foreach ($scoes->elements as $manifest => $orgs) foreach ($orgs as $org => $items) foreach ($items as $ident => $item) {
  $r = ['manifest' => $manifest, 'organization' => $org];
  foreach ($standard as $k) $r[$k] = isset($item->$k) ? $item->$k : '';
  $opt = [];
  foreach (scorm_optionals_data($item, $standard) as $k) if (isset($item->$k)) $opt[$k] = $item->$k;
  $r['data'] = $opt; $out[] = $r;
}
echo json_encode(['version' => $scoes->version, 'defaultorg' => $scoes->defaultorg ?? null, 'items' => $out], JSON_PRETTY_PRINT|JSON_UNESCAPED_UNICODE), "\n";
