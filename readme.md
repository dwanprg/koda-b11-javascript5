```mermaid

flowchart LR
s@{ shape: sm-circ, label: "start" }
init@{ shape: rect, label: "n = [30, 70, 90, 60, 50]<br>max = n[0]<br>min = n[0]<br>jumlah = 0<br>x = 0" }
condX@{ shape: diam, label: "x < n.length ?" }

    condMax@{ shape: diam, label: "n[x] > max ?" }
    setMax@{ shape: rect, label: "max = n[x]" }

    condMin@{ shape: diam, label: "n[x] < min ?" }
    setMin@{ shape: rect, label: "min = n[x]" }

    addJumlah@{ shape: rect, label: "jumlah += n[x]<br>x++" }
    printRes@{ shape: lean-r, label: "Max, Min,<br>jumlah / n.length" }
    e@{ shape: dbl-circ, label: "end" }

    s --> init --> condX
    condX -- Tidak --> printRes --> e
    condX -- Ya --> condMax

    condMax -- Ya --> setMax --> condMin
    condMax -- Tidak --> condMin

    condMin -- Ya --> setMin --> addJumlah
    condMin -- Tidak --> addJumlah

    addJumlah --> condX

```
