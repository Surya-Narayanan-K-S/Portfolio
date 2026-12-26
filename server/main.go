package main

import (
	"log"
	"net/http"
	"os"
	"path/filepath"
)

func main() {
	port := os.Getenv("PORT")
	if port == "" {
		port = "8080"
	}

	mux := http.NewServeMux()
	mux.HandleFunc("/api/health", handleHealth)
	mux.HandleFunc("/api/profile", handleProfile)
	mux.HandleFunc("/api/projects", handleProjects)
	mux.HandleFunc("/api/skills", handleSkills)
	mux.HandleFunc("/api/contact", handleContact)

	staticDir := filepath.Join("..", "public")
	if info, err := os.Stat(staticDir); err == nil && info.IsDir() {
		mux.Handle("/assets/", http.FileServer(http.Dir(staticDir)))
	}

	addr := ":" + port
	log.Printf("Surya Portfolio Go server listening on http://localhost%s", addr)
	if err := http.ListenAndServe(addr, withCORS(mux)); err != nil {
		log.Fatalf("server error: %v", err)
	}
}
