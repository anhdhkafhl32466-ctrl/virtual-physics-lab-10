import React from 'react';
import { SimulationId } from '../../types/physics';
import { Ch1MeasurementSim } from './Ch1MeasurementSim';
import { SimBai4QuangDuongDoDichChuyen } from './Ch2DistanceDisplacementSim';
import { SimBai6DoTocDo, SimBai9BienDoiDeu } from './Ch2SpeedAndAccelSims';
import {
  SimBai10RoiTuDo,
  SimBai11DoGiaTocRoi,
  SimBai12ChuyenDongNem,
} from './Ch2FreeFallAndProjectileSims';
import {
  SimBai13Va22TongHopLuc,
  SimBai14DinhLuat1Newton,
  SimBai15DinhLuat2Newton,
  SimBai16DinhLuat3Newton,
} from './Ch3ForcesAndNewtonSims';
import { SimBai18LucMaSat, SimBai21MomentLuc } from './Ch3FrictionAndMomentSims';
import { SimBai26BaoToanCoNang, SimBai29Va30DongLuong } from './Ch4AndCh5Sims';
import {
  SimBai32LucHuongTam,
  SimBai33BienDangLoXo,
  SimBai34ApSuatChatLong,
} from './Ch6AndCh7Sims';

export const SimulationRenderer: React.FC<{ simulationId: SimulationId }> = ({
  simulationId,
}) => {
  switch (simulationId) {
    case 'bai-3-sai-so':
      return <Ch1MeasurementSim />;
    case 'bai-4-quang-duong-do-dich-chuyen':
      return <SimBai4QuangDuongDoDichChuyen />;
    case 'bai-6-do-toc-do':
      return <SimBai6DoTocDo />;
    case 'bai-9-bien-doi-deu':
      return <SimBai9BienDoiDeu />;
    case 'bai-10-roi-tu-do':
      return <SimBai10RoiTuDo />;
    case 'bai-11-do-gia-toc-roi':
      return <SimBai11DoGiaTocRoi />;
    case 'bai-12-chuyen-dong-nem':
      return <SimBai12ChuyenDongNem />;
    case 'bai-13-22-tong-hop-luc':
      return <SimBai13Va22TongHopLuc />;
    case 'bai-14-dinh-luat-1-newton':
      return <SimBai14DinhLuat1Newton />;
    case 'bai-15-dinh-luat-2-newton':
      return <SimBai15DinhLuat2Newton />;
    case 'bai-16-dinh-luat-3-newton':
      return <SimBai16DinhLuat3Newton />;
    case 'bai-18-luc-ma-sat':
      return <SimBai18LucMaSat />;
    case 'bai-21-moment-luc':
      return <SimBai21MomentLuc />;
    case 'bai-26-bao-toan-co-nang':
      return <SimBai26BaoToanCoNang />;
    case 'bai-29-30-bao-toan-dong-luong':
      return <SimBai29Va30DongLuong />;
    case 'bai-32-luc-huong-tam':
      return <SimBai32LucHuongTam />;
    case 'bai-33-bien-dang-lo-xo':
      return <SimBai33BienDangLoXo />;
    case 'bai-34-ap-suat-chat-long':
      return <SimBai34ApSuatChatLong />;
    default:
      return null;
  }
};
