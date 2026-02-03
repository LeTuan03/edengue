import React, { useRef, useState } from 'react';
import { Slider, Button, Input, Typography, Space } from 'antd';
import Draggable from 'react-draggable';
import HeatmapLayer from 'ol/layer/Heatmap';
import {useTranslation} from "react-i18next";
import {DownOutlined, UpOutlined} from "@ant-design/icons";

interface AnimatedHeatmapProps {
  heatmapLayer: HeatmapLayer;
  isVisible: boolean;
}

export default function AnimatedHeatmap({ heatmapLayer, isVisible }: AnimatedHeatmapProps)  {
  const [startDate, setStartDate] = useState('');
  const [endDate, setEndDate] = useState('');
  const [intervalDays, setIntervalDays] = useState(1);
  const [windowDays, setWindowDays] = useState(14);
  const [sliderValue, setSliderValue] = useState(0);
  const [currentDate, setCurrentDate] = useState(null);
  const [isAnimating, setIsAnimating] = useState(false);
  const [isPaused, setIsPaused] = useState(false);
  const [collapsed, setCollapsed] = useState(false);

  const animationInterval = useRef(null);
  const {t} = useTranslation(["forecast-information"]);

  const parseDate = (str) => {
    try {
      return new Date(str);
    } catch {
      return null;
    }
  };

  const updateHeatmapFeatures = (viewDate) => {
    const source = heatmapLayer.getSource();
    const startWindow = new Date(viewDate);
    startWindow.setDate(startWindow.getDate() - windowDays);

    const allFeatures = source.getFeatures();
    const filtered = allFeatures.filter((feature) => {
      const dateStr = feature.get('date_detected');
      if (!dateStr) return false;
      const featureDate = new Date(dateStr);
      return featureDate > startWindow && featureDate <= viewDate;
    });

    source.clear();
    source.addFeatures(filtered);
  };

  const stopAnimation = () => {
    clearInterval(animationInterval.current);
    animationInterval.current = null;
    setCurrentDate(null);
    setIsPaused(false);
    setIsAnimating(false);
    setSliderValue(0);
  };

  const startAnimation = () => {
    const start = parseDate(startDate);
    const end = parseDate(endDate);
    if (!start || !end || start >= end) {
      alert('Invalid date range.');
      return;
    }

    let viewDate = currentDate || new Date(start);
    setCurrentDate(viewDate);
    setSliderValue(viewDate.getTime());
    setIsAnimating(true);
    setIsPaused(false);

    animationInterval.current = setInterval(() => {
      if (isPaused) return;

      if (viewDate > end) {
        stopAnimation();
        return;
      }

      updateHeatmapFeatures(viewDate);
      setSliderValue(viewDate.getTime());

      viewDate.setDate(viewDate.getDate() + intervalDays);
      setCurrentDate(new Date(viewDate));
    }, 500);
  };

  const pauseAnimation = () => {
    setIsPaused(true);
  };

  const resumeAnimation = () => {
    setIsPaused(false);
  };

  return isVisible ? (
    <Draggable handle=".drag-handle">
      <Space sx={{
        width: 300,
        p: 2,
        position: 'absolute',
        top: 10,
        right: 10,
        bgcolor: 'white',
        borderRadius: 2,
        boxShadow: 3,
        zIndex: 1000,
      }}>
        <Space className="drag-handle" sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', cursor: 'move' }}>
          <Typography variant="h6">Heatmap Animation</Typography>
          <Space>
            <Button
                type="text"
                size="small"
                onClick={() => setCollapsed(!collapsed)}
                icon={collapsed ? <DownOutlined /> : <UpOutlined />}
            />
          </Space>
        </Space>

        {!collapsed && (
          <>
            <Input
              label="Start Date"
              type="date"
              value={startDate}
              onChange={(e) => setStartDate(e.target.value)}
              InputLabelProps={{ shrink: true }}
              size="small"
              fullWidth
              margin="dense"
            />
            <Input
              label="End Date"
              type="date"
              value={endDate}
              onChange={(e) => setEndDate(e.target.value)}
              InputLabelProps={{ shrink: true }}
              size="small"
              fullWidth
              margin="dense"
            />
            <Input
              label="Interval (days)"
              type="number"
              value={intervalDays}
              onChange={(e) => setIntervalDays(parseInt(e.target.value))}
              size="small"
              fullWidth
              margin="dense"
            />
            <Input
              label="Window Size (days)"
              type="number"
              value={windowDays}
              onChange={(e) => setWindowDays(parseInt(e.target.value))}
              size="small"
              fullWidth
              margin="dense"
            />
            <Slider
              value={sliderValue}
              min={parseDate(startDate)?.getTime() || 0}
              max={parseDate(endDate)?.getTime() || 100}
              onChange={(e, val) => setSliderValue(val)}
              disabled={!isAnimating}
            />
            <Typography variant="body2">
              {sliderValue ? new Date(sliderValue).toISOString().split('T')[0] : 'No date'}
            </Typography>
            <Space sx={{ mt: 1, display: 'flex', gap: 1 }}>
              <Button variant="contained" onClick={startAnimation} disabled={isAnimating && !isPaused}>{t("start")}</Button>
              <Button variant="contained" onClick={pauseAnimation} disabled={!isAnimating || isPaused}>  {t("pause")}</Button>
              <Button variant="contained" onClick={resumeAnimation} disabled={!isAnimating || !isPaused}> {t("continue")}</Button>
              <Button variant="outlined" onClick={stopAnimation}>   {t("stop")}</Button>
            </Space>
          </>
        )}
      </Space>
    </Draggable>
  ) : null;
}
