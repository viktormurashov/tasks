package main

import (
	"flag"
	"fmt"
	"strings"
)

func main() {
	task := flag.String("task", "all", "Task to run: A, B, or all")
	flag.Parse()

	switch strings.ToLower(*task) {
	case "a":
		runTaskA()
	case "b":
		runTaskB()
	case "all":
		runTaskA()
		runTaskB()
	default:
		fmt.Println("Invalid value for -task. Use: A, B, or all")
	}
}
