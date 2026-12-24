# stills in 3 parallel browsers -> /tmp/s.jpg
a=("$@");for k in 0 1 2;do l=();for((i=k;i<${#a[@]};i+=3));do l+=(${a[i]});done;[ ${#l[@]} -gt 0 ]&&timeout 100 node render.js s ${l[@]} >/tmp/st$k.log & done;wait
l="";for t in "$@";do l="$l out/s_$t.jpg";done;montage -label '%f' $l -resize 310x -tile 6x -geometry +4+4 /tmp/s.jpg
