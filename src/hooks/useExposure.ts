import { useState } from 'react';
import {
  APERTURE_STOPS,
  EXPOSURE_GUIDES,
  EXPOSURE_PRESETS,
  ISO_STOPS,
  SHUTTER_STOPS
} from '../data/exposure';

export function useExposure() {
  const [apertureIdx, setApertureIdx] = useState(1);
  const [shutterIdx, setShutterIdx] = useState(2);
  const [isoIdx, setIsoIdx] = useState(1);
  const [presetNote, setPresetNote] = useState('Pilih preset atau geser slider secara manual.');
  const [activeGuideId, setActiveGuideId] = useState<string>(EXPOSURE_GUIDES[0].id);

  const blurPx = Math.max(0, (6 - apertureIdx) * 1.8);
  const motionBlur = shutterIdx * 1.6;
  const trailWidth = 18 + shutterIdx * 10;
  const noiseOpacity = Math.min(0.45, isoIdx * 0.07);
  const evScore = 6 - apertureIdx + shutterIdx + isoIdx - 6;
  const brightness = Math.max(0.5, Math.min(1.65, 1 + evScore * 0.09));

  const meterLabel =
    evScore <= -2 ? 'Terlalu Gelap' : evScore >= 2 ? 'Terlalu Terang' : 'Seimbang';

  const applyPreset = (presetId: string) => {
    const preset = EXPOSURE_PRESETS.find((p) => p.id === presetId);
    if (!preset) return;
    setApertureIdx(preset.apertureIndex);
    setShutterIdx(preset.shutterIndex);
    setIsoIdx(preset.isoIndex);
    setPresetNote(preset.note);
  };

  const updateAperture = (idx: number) => {
    setApertureIdx(idx);
    setPresetNote('Pengaturan manual aktif.');
  };

  const updateShutter = (idx: number) => {
    setShutterIdx(idx);
    setPresetNote('Pengaturan manual aktif.');
  };

  const updateIso = (idx: number) => {
    setIsoIdx(idx);
    setPresetNote('Pengaturan manual aktif.');
  };

  const activeGuide =
    EXPOSURE_GUIDES.find((g) => g.id === activeGuideId) ?? EXPOSURE_GUIDES[0];

  return {
    apertureIdx,
    shutterIdx,
    isoIdx,
    apertureLabel: APERTURE_STOPS[apertureIdx],
    shutterLabel: SHUTTER_STOPS[shutterIdx],
    isoLabel: ISO_STOPS[isoIdx],
    presetNote,
    activeGuideId,
    setActiveGuideId,
    activeGuide,
    blurPx,
    motionBlur,
    trailWidth,
    noiseOpacity,
    brightness,
    meterLabel,
    applyPreset,
    updateAperture,
    updateShutter,
    updateIso
  };
}
