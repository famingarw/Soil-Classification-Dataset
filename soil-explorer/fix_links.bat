@echo off
cd /d "g:\Devs\soil dataset\Soil-Classification-Dataset\Soil-Classification-Dataset\soil-explorer"
if not exist public\Original-Dataset mklink /J public\Original-Dataset ..\Original-Dataset
if not exist public\CyAUG-Dataset mklink /J public\CyAUG-Dataset ..\CyAUG-Dataset
dir public
