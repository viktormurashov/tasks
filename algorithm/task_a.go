package main

import "fmt"

func runTaskA() {
	xStart := 1.56
	xEnd := 4.71
	step := 0.63

	fmt.Println("Task A: y = (a + b*x) / sqrt(lg^3(x))")
	fmt.Printf("a = %.1f, b = %.0f\n", a, b)
	fmt.Printf("Range: xStart = %.2f, xEnd = %.2f, step = %.2f\n\n", xStart, xEnd, step)
	fmt.Printf("%-12s %-24s\n", "x", "y")
	fmt.Println("----------------------------------------")

	for x := xStart; x <= xEnd+1e-9; x += step {
		printRow(x)
	}
}
