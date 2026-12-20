import { LOUVRE_ARTWORKS } from './louvre';
import { ORSAY_ARTWORKS } from './orsay';
import { POMPIDOU_ARTWORKS } from './pompidou';
import { Artwork, MuseumWing } from './types';

export type { Artwork, BespokeArtType, Hotspot, MuseumId, MuseumWing } from './types';

export const MUSEUM_WINGS: MuseumWing[] = [
  {
    id: 'louvre',
    name: 'Bảo tàng Louvre',
    frenchName: 'Musée du Louvre',
    era: 'Phục Hưng – Cổ Điển · TK XV–XIX',
    weeksRange: 'Tuần 01 – 19',
    accentColor: '#C8A26A',
    accentSoft: 'rgba(200, 162, 106, 0.16)',
    subtitle: 'Nơi ánh sáng cổ điển dạy Mona cách mở lòng đón nhận và lắng nghe thế giới.',
    curatorNote:
      'Hành trình bắt đầu giữa những hành lang đá vôi vàng ấm của cung điện Louvre. Suốt 19 tuần đầu tiên, Dadé dạy Mona cách đứng thật lâu trước một bức họa duy nhất để học về lòng biết ơn, nụ cười dịu dàng, sự điềm tĩnh và lòng can đảm nhìn thẳng vào chính mình.',
  },
  {
    id: 'orsay',
    name: 'Bảo tàng Orsay',
    frenchName: "Musée d'Orsay",
    era: 'Hiện Thực – Ấn Tượng · TK XIX–XX',
    weeksRange: 'Tuần 20 – 35',
    accentColor: '#7B9BB8',
    accentSoft: 'rgba(123, 155, 184, 0.16)',
    subtitle: 'Nhà ga cũ ngập tràn ánh sáng — nơi hội họa bước ra ngoài khuôn mẫu để nắm bắt khoảnh khắc sống.',
    curatorNote:
      'Rời Louvre sang bờ trái sông Seine, 16 tuần tại Bảo tàng Orsay dưới mái vòm kính khổng lồ rung động bởi làn khói tàu Monet, điệu múa Degas, cơn giông Van Gogh và nỗi đau chia ly của Camille Claudel — dạy Mona rằng cuộc đời đẹp nhất ở chính sự mong manh đang chuyển động.',
  },
  {
    id: 'pompidou',
    name: 'Trung tâm Pompidou',
    frenchName: 'Centre Pompidou · Beaubourg',
    era: 'Hiện Đại – Đương Đại · TK XX–XXI',
    weeksRange: 'Tuần 36 – 52',
    accentColor: '#D96B52',
    accentSoft: 'rgba(217, 107, 82, 0.16)',
    subtitle: 'Chặng cuối của 52 tuần: phá vỡ hình hài quen thuộc để tìm thấy ánh sáng ngay trong bóng tối.',
    curatorNote:
      'Trong 17 tuần cuối cùng của một năm tại Beaubourg — thế giới của màu sắc trừu tượng, sự nổi loạn và tái sinh — từ giấy cắt dán Matisse, sắc xanh IKB của Yves Klein đến bức Outrenoir đen tuyền của Pierre Soulages ở tuần 52, Mona hiểu rằng: ngay cả khi bóng tối ập đến, ánh sáng vẫn phản chiếu từ bên trong.',
  },
];

export const ARTWORKS: Artwork[] = [
  ...LOUVRE_ARTWORKS,
  ...ORSAY_ARTWORKS,
  ...POMPIDOU_ARTWORKS,
];

export const BOOK_FACTS = {
  title: 'Đôi Mắt Của Mona',
  originalTitle: 'Les Yeux de Mona',
  author: 'Thomas Schlesser',
  premise:
    'Một buổi chiều, cô bé Mona 10 tuổi đột ngột mất thị lực trong 63 phút. Trước nguy cơ bóng tối có thể vĩnh viễn ập xuống, ông ngoại Henry (Dadé) bí mật hủy những buổi khám tâm lý chiều thứ Tư để dẫn cháu gái đi qua 3 bảo tàng lớn nhất Paris — Louvre, Orsay và Pompidou — ngắm duy nhất một kiệt tác mỗi tuần suốt trọn vẹn 52 tuần lễ.',
  coreMessage:
    '«Ta thường có đôi mắt khỏe mạnh nhưng lại lướt qua thế giới một cách vội vã. Chỉ khi biết ánh sáng là hữu hạn, ta mới học được cách dừng lại thật lâu để thực sự nhìn thấy vẻ đẹp của cuộc đời.»',
};
