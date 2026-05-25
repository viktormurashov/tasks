package main

import "fmt"

func runTaskB() {
	xValues := []float64{2.4, 2.8, 3.9, 4.7, 3.16}

	fmt.Println("\nTask B: fixed x values")
	fmt.Printf("%-12s %-24s\n", "x", "y")
	fmt.Println("----------------------------------------")

	for _, x := range xValues {
		printRow(x)
	}
}
