<meta charset="utf-8">
<?php
// Задание 1
	function depositCount($amount, $term, $annual) {
    $interest = $amount / (100 * $annual) * ($term / 12);
    echo $amount + $interest;
  }
// Задание 2
function getDate($day, $month) {
    $date = new DateTime();
    $date->setDate(2024, $month, $day);

    $formatter = new IntlDateFormatter(
        'ru_RU',
        IntlDateFormatter::NONE,
        IntlDateFormatter::NONE,
        null,
        null,
        'd MMMM'
    );

    return $formatter->format($date);
}

?>