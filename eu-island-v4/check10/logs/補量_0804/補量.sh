#!/bin/bash
# 第十次收尾：最終版 0804cd86 補量（一次一個瀏覽器，依序）
O="/mnt/project-files/中歐旅遊島/介面重設計/第四版_實景模型/獨立檢查10"; cd /root/w/ck10; L=$O/logs/補量_0804; S=$O/shots/補量_0804
srv(){ curl -s -o /dev/null http://127.0.0.1:8813/eu-island-cdn.html || (cd /root/w/eu && nohup python3 -m http.server 8813 --bind 127.0.0.1 >/dev/null 2>&1 &); sleep 1; }
md5sum /root/w/eu/eu-island-cdn.html /root/w/eu/delivered.html > $L/md5_開始.txt; date -u >> $L/md5_開始.txt
echo "start $(date -u +%T)" >> $L/chain.log
srv; timeout 400 node bridge10.mjs eu-island-cdn.html $L/bridge_0804.json $S/bridge >> $L/bridge.out 2>&1
srv; timeout 400 node nat9.mjs eu-island-cdn.html $L/nat9_0804.json >> $L/nat.out 2>&1
echo "BR_NAT $(date -u +%T)" >> $L/chain.log
for s in 11 55; do for wx in sun rain; do srv; timeout 700 node coll10.mjs eu-island-cdn.html $wx $L/coll/coll_eu-island-cdn_${wx}_s$s.json 240 $s >> $L/coll/coll_summary.jsonl 2>>$L/coll/coll.err; done; done
echo "COLL $(date -u +%T)" >> $L/chain.log
srv; timeout 600 node hop10.mjs eu-island-cdn.html $S/hop_0804_s11 11 240 >> $L/hop.out 2>&1
for v in eu-island-cdn delivered; do srv; timeout 300 node brshot10.mjs $v.html $S/近看_$v >> $L/brshot.out 2>&1; done
md5sum /root/w/eu/eu-island-cdn.html /root/w/eu/delivered.html > $L/md5_結束.txt; date -u >> $L/md5_結束.txt
echo "DONE $(date -u +%T)" >> $L/chain.log
