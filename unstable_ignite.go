package main

import (
	"log"
	"os"
	"os/exec"
)

func main() {
	log.Println("Building...")
	cmd := exec.Command("yarn", "run", "build")
	cmd1 := exec.Command("yarn", "run", "start")

	cmd.Stdout = os.Stdout
	cmd.Stderr = os.Stderr

	cmd1.Stdout = os.Stdout
	cmd1.Stderr = os.Stderr
	err := cmd.Run()

	err1 := cmd1.Run()

	if err != nil {
		log.Fatal(err)
	}

	if err1 != nil {
		log.Fatal(err1)
	}

	log.Println("NextJS app is ready!")

}
