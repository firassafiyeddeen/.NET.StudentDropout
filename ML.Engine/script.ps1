# Set paths
$inputPath = "synthetic_student_dataset2.csv"
$outputPath = "synthetic_student_dataset_updated.csv"

# Load CSV
$data = Import-Csv $inputPath

# Normalize helper function
function NormalizeValue {
    param ($value, $min, $max)
    if ($max - $min -eq 0) { return 0 }
    return ($value - $min) / ($max - $min)
}

# Precompute min/max for family income
$incomeValues = $data | ForEach-Object { [double]($_.'Family Income') }
$incomeMin = ($incomeValues | Measure-Object -Minimum).Minimum
$incomeMax = ($incomeValues | Measure-Object -Maximum).Maximum

# Update data with dropout logic
$data | ForEach-Object {
    $attendance = 1 - [double]($_.Attendence)
    $academicPerformance = 1 - ([double]($_.'Academic Performance') / 4.0)
    $social = 1 - ([double]($_.'Social activity') / 10.0)
    $academicSupport = 1 - [int]($_.'Academic Support (1/0)')
    $psychSupport = 1 - [int]($_.'Psychological Support (1/0)')
    $income = NormalizeValue ([double]($_.'Family Income')) $incomeMin $incomeMax
    $incomeFactor = 1 - $income

    # Weighted risk score
    $risk = ($attendance * 0.3) + ($academicPerformance * 0.3) + ($social * 0.1) +
            ($academicSupport * 0.1) + ($psychSupport * 0.1) + ($incomeFactor * 0.1)

    # Threshold
    $_.'Dropping out' = if ($risk -gt 0.55) { 'Yes' } else { 'No' }
}

# Save updated data
$data | Export-Csv -Path $outputPath -NoTypeInformation -Encoding UTF8

Write-Host "Updated dataset saved to: $outputPath"
