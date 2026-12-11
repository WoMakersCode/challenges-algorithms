/**
 * Algoritmo de Dijkstra para encontrar o caminho mais curto
 * a partir de um vértice de origem em um grafo ponderado não-negativo.
 */
function dijkstra(graph, source) {
  const n = graph.length;
  const dist = new Array(n).fill(Infinity);
  const sptSet = new Array(n).fill(false);
  dist[source] = 0;

  for (let count = 0; count < n - 1; count++) {
    let u = -1;
    let minDist = Infinity;
    for (let v = 0; v < n; v++) {
      if (!sptSet[v] && dist[v] <= minDist) {
        minDist = dist[v];
        u = v;
      }
    }
    if (u === -1 || dist[u] === Infinity) break;
    sptSet[u] = true;

    for (let v = 0; v < n; v++) {
      if (!sptSet[v] && graph[u][v] !== 0 && dist[u] + graph[u][v] < dist[v]) {
        dist[v] = dist[u] + graph[u][v];
      }
    }
  }

  return dist;
}

// Grafo de exemplo do enunciado (9 vértices, 0 a 8)
const graph = [
  [0, 4, 0, 0, 0, 0, 0, 8, 0],
  [4, 0, 8, 0, 0, 0, 0, 11, 0],
  [0, 8, 0, 7, 0, 4, 0, 0, 2],
  [0, 0, 7, 0, 9, 14, 0, 0, 0],
  [0, 0, 0, 9, 0, 10, 0, 0, 0],
  [0, 0, 4, 14, 10, 0, 2, 0, 0],
  [0, 0, 0, 0, 0, 2, 0, 1, 6],
  [8, 11, 0, 0, 0, 0, 1, 0, 7],
  [0, 0, 2, 0, 0, 0, 6, 7, 0],
];

const distances = dijkstra(graph, 0);
console.log("Vértice\tDistância da origem (0)");
distances.forEach((d, i) => console.log(`${i}\t${d}`));