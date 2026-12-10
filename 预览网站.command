#!/bin/zsh
cd "${0:A:h}"
hugo_bin=./.local/hugo
if [[ ! -x "$hugo_bin" ]]; then hugo_bin=hugo; fi
"$hugo_bin" server --bind 127.0.0.1 --port 1313 --baseURL http://127.0.0.1:1313/ --openBrowser
