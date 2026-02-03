import { useEffect } from 'react';
import { Map as OlMap } from 'ol';
import { Feature } from 'ol';
import { Layer } from 'ol/layer';

interface UseLayerInteractionProps {
  map: OlMap | null;
  layerid: string;
  onClick?: (feature: Feature, map: OlMap) => void;
  active: boolean;
}

export default function useLayerInteraction({
                                              map,
                                              layerid,
                                              onClick,
                                              active,
                                            }: UseLayerInteractionProps): void {
  useEffect(() => {
    if (!map || !active) return;

    const handleClick = (evt: any) => {
      if (!onClick) return;

      const layer = map
          .getLayers()
          .getArray()
          .find((l: any) => l.get('interaction') === layerid);

      if (!layer) return;

      map.forEachFeatureAtPixel(evt.pixel, (feature, layerCandidate) => {
        if (layerCandidate === layer) {
          onClick(feature, map);
        }
      });
    };

    const handlePointerMove = (evt: any) => {
      let currentFeature: Feature | null = null;

      const interactiveLayers = map
          .getLayers()
          .getArray()
          .filter((l: any) =>
              ['incidence', 'cluster'].includes(l.get('interaction'))
          );

      map.forEachFeatureAtPixel(evt.pixel, (feature, layerCandidate) => {
        if (interactiveLayers.includes(layerCandidate)) {
          currentFeature = feature;
          return true;
        }
        return false;
      });

      const targetEl = map.getTargetElement();
      if (targetEl) {
        targetEl.style.cursor = currentFeature ? 'pointer' : '';
      }
    };

    map.on('click', handleClick);
    map.on('pointermove', handlePointerMove);

    return () => {
      map.un('click', handleClick);
      map.un('pointermove', handlePointerMove);
    };
  }, [map, onClick, active, layerid]);
}
