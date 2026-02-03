const olLayers = {}; // shared layer dictionary
const LayerManager = {
  addLayer: (layerid, layer, map) => {
    if (!olLayers[layerid]) {
      map?.addLayer(layer);
      olLayers[layerid] = layer;
    } else {
      console.warn(`LayerManager: Layer with ID "${layerid}" already exists`);
      return olLayers[layerid];      
    }
  },

  removeLayer: (layerid, map) => {
    const layer = olLayers[layerid];
    if (layer) {
      map?.removeLayer(layer);
      delete olLayers[layerid];
    }
  },

  getLayer: (layerid) => {
    return olLayers[layerid] || null;
  },

  getAllLayers: () => {
    return { ...olLayers };
  },
};

export default LayerManager;
