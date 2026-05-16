package main

import (
	"fmt"
	"math"
)

const (
	a = 7.2
	b = 13.0
)

// calcY вычисляет y = (a + b*x) / sqrt(lg^3(x)).
func calcY(x float64) (float64, error) {
	if x <= 0 {
		return 0, fmt.Errorf("x must be > 0")
	}

	lg := math.Log10(x)
	if lg == 0 {
		return 0, fmt.Errorf("lg(x) must not be 0")
	}

	underRoot := math.Pow(lg, 3)
	if underRoot <= 0 {
		return 0, fmt.Errorf("expression under square root must be positive")
	}

	return (a + b*x) / math.Sqrt(underRoot), nil
}

func printRow(x float64) {
	y, err := calcY(x)
	if err != nil {
		fmt.Printf("%-12.6f %-24s\n", x, "undefined ("+err.Error()+")")
		return
	}
	fmt.Printf("%-12.6f %-24.6f\n", x, y)
}
