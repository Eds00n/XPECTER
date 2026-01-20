/* ================= LOADING ================= */
window.addEventListener("load",()=>{
  setTimeout(()=>{
    document.getElementById("loading").classList.add("fade-out");
  },3600); // 3,6 segundos de loading
});


/* ================= GRÁFICO ================= */
new Chart(chart1,{
  type:'doughnut',
  data:{
    labels:['Impostos','Custos','Lucro'],
    datasets:[{
      data:[38,42,20],
      backgroundColor:['#7f3fff','#3a225c','#b77bff']
    }]
  },
  options:{
    plugins:{legend:{labels:{color:'#fff'}}}
  }
});
