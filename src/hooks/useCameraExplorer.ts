import { useCallback, useState } from 'react';
import { CAMERA_LIST, type CameraSpec, type CameraType } from '../data/cameras';

export function useCameraExplorer() {
  const [activeType, setActiveType] = useState<CameraType>('dslr');
  const [activeComponentId, setActiveComponentId] = useState<string | null>(null);
  const [pinsVisible, setPinsVisible] = useState(true);
  const [modelSource, setModelSource] = useState<'glb' | 'procedural'>('procedural');
  const [viewerStatus, setViewerStatus] = useState<string | null>('Memuat model 3D...');

  const activeSpec: CameraSpec =
    CAMERA_LIST.find((c) => c.id === activeType) ?? CAMERA_LIST[0];

  const selectCameraType = useCallback((type: CameraType) => {
    setActiveType(type);
    setActiveComponentId(null);
    const nextName = CAMERA_LIST.find((c) => c.id === type)?.name ?? 'Kamera';
    setViewerStatus(`Memuat model ${nextName}...`);
  }, []);

  const togglePins = useCallback(() => {
    setPinsVisible((prev) => !prev);
  }, []);

  return {
    activeType,
    activeSpec,
    activeComponentId,
    setActiveComponentId,
    pinsVisible,
    togglePins,
    modelSource,
    setModelSource,
    viewerStatus,
    setViewerStatus,
    selectCameraType
  };
}
