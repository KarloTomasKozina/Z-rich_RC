package main

import (
	"fmt"
	"net"
	"net/http"
	"os"
	"os/exec"
	"path/filepath"
	"runtime"
)

func main() {
	dir, _ := os.Executable()
	os.Chdir(filepath.Dir(dir))
	l, e := net.Listen("tcp4", "127.0.0.1:48165")
	if e != nil {
		panic(e)
	}
	url := "http://" + l.Addr().String() + "/"
	fmt.Println("Zuerich RC - Fenster offen lassen / keep open", url)
	switch runtime.GOOS {
	case "windows":
		exec.Command("rundll32", "url.dll,FileProtocolHandler", url).Start()
	case "darwin":
		exec.Command("open", url).Start()
	default:
		exec.Command("xdg-open", url).Start()
	}
	fs := http.FileServer(http.Dir("."))
	http.Serve(l, http.HandlerFunc(func(w http.ResponseWriter, r *http.Request) {
		if r.Host != l.Addr().String() {
			http.Error(w, "Host", 403)
			return
		}
		fs.ServeHTTP(w, r)
	}))
}
