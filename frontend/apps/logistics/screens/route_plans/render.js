export function render({definitions,dataTableScreen}){
  const config=definitions.route_plans;
  return `${dataTableScreen('route_plans',{...config,description:'Build a local plan linked to a trip. Add start, destination and stop coordinates, then use nearest-stop ordering to estimate distance without a map service.'})}<p class="muted-note gap-top">Stop format: <code>Name|latitude|longitude; Next stop|latitude|longitude</code>. The local optimizer uses straight-line distance and a nearest-next-stop heuristic.</p>`;
}
