import { isValidAge } from './profile';
import type {
  BenefitLens,
  CorpusIndexEntry,
  SelfCheckAnswer,
  SelfCheckState,
  UserProfile,
  WillTag,
} from './types';

export type SelfCheckMod = 'Cơ thể' | 'Sơ cứu' | 'Sức lực & Tinh thần' | 'Tiền bạc' | 'Tài khoản & Phòng lừa đảo';

export const SELFCHECK_MODS: SelfCheckMod[] = [
  'Cơ thể',
  'Sơ cứu',
  'Sức lực & Tinh thần',
  'Tiền bạc',
  'Tài khoản & Phòng lừa đảo',
];

export interface SelfCheckQuestion {
  id: string;
  entryId: string;
  group: string;
  mod: SelfCheckMod;
  text: string;
  hint?: string;
  vnContextHint?: string;
  alsoEntryIds?: string[];
  cnInstitutionOnly?: boolean;
  when?: (p: UserProfile) => boolean;
}

const ageAtLeast = (p: UserProfile, minAge: number) => isValidAge(p.age) && p.age >= minAge;
const hasYoungChild = (p: UserProfile) => p.infantUnder3 || p.child3to18;

export const SELFCHECK_QUESTIONS: SelfCheckQuestion[] = [
  // 1. Thuốc lá, rượu bia và trầu cau
  {
    id: '2-1',
    entryId: '2-1',
    group: 'Thuốc lá, rượu bia và trầu cau',
    mod: 'Cơ thể',
    text: 'Không hút thuốc lá, hoặc đã bỏ thuốc hoàn toàn',
    alsoEntryIds: ['2-3', '2-5'],
  },
  {
    id: '2-19',
    entryId: '2-19',
    group: 'Thuốc lá, rượu bia và trầu cau',
    mod: 'Cơ thể',
    text: 'Không uống rượu bia, hoặc rất hiếm khi uống',
  },
  {
    id: '2-8',
    entryId: '2-8',
    group: 'Thuốc lá, rượu bia và trầu cau',
    mod: 'Cơ thể',
    text: 'Không nhai trầu cau',
    hint: 'Nếu không có thói quen này, chọn «Đã làm» hoặc «Bỏ qua».',
  },

  // 2. Ăn uống
  {
    id: '2-7',
    entryId: '2-7',
    group: 'Ăn uống',
    mod: 'Cơ thể',
    text: 'Cơ bản không uống trà sữa, nước ngọt có ga, nước ép đóng chai có đường',
  },
  {
    id: '2-18',
    entryId: '2-18',
    group: 'Ăn uống',
    mod: 'Cơ thể',
    text: 'Ít ăn thịt chế biến sẵn (xúc xích, giăm bông, thịt xông khói, thịt hộp)',
  },
  {
    id: '2-24',
    entryId: '2-24',
    group: 'Ăn uống',
    mod: 'Cơ thể',
    text: 'Một phần tinh bột hằng ngày là ngũ cốc nguyên hạt (gạo lứt, yến mạch, bánh mì nguyên cám)',
  },
  {
    id: '2-27',
    entryId: '2-27',
    group: 'Ăn uống',
    mod: 'Cơ thể',
    text: 'Mỗi ngày ăn đủ khoảng 400–500 g rau củ và trái cây (5 phần)',
  },
  {
    id: '2-22',
    entryId: '2-22',
    group: 'Ăn uống',
    mod: 'Cơ thể',
    text: 'Mỗi ngày ăn một nắm nhỏ các loại hạt (hạnh nhân, óc chó, đậu phộng không muối...)',
  },
  {
    id: '2-9',
    entryId: '2-9',
    group: 'Ăn uống',
    mod: 'Cơ thể',
    text: 'Nấu ăn ở nhà dùng muối ít natri (muối kali)',
    hint: 'Người suy thận hoặc đang dùng thuốc lợi tiểu giữ kali cần hỏi bác sĩ trước; không phù hợp có thể chọn Bỏ qua.',
  },
  {
    id: '2-30',
    entryId: '2-30',
    group: 'Ăn uống',
    mod: 'Cơ thể',
    text: 'Trà, canh, cà phê nóng đều để nguội bớt mới uống, không uống lúc còn nóng bỏng',
  },
  {
    id: '2-42',
    entryId: '2-42',
    group: 'Ăn uống',
    mod: 'Cơ thể',
    text: 'Khi xào nấu luôn bật máy hút mùi từ lúc bật bếp đến sau khi nấu xong',
    hint: 'Không nấu ăn có thể chọn Bỏ qua.',
  },

  // 3. Vận động, giấc ngủ và ánh sáng
  {
    id: '2-11',
    entryId: '2-11',
    group: 'Vận động, giấc ngủ và ánh sáng',
    mod: 'Cơ thể',
    text: 'Mỗi ngày đi khoảng 7.000 bước, hoặc mỗi tuần cộng dồn đi bộ nhanh ≥ 150 phút',
  },
  {
    id: '2-16',
    entryId: '2-16',
    group: 'Vận động, giấc ngủ và ánh sáng',
    mod: 'Cơ thể',
    text: 'Mỗi tuần có tập sức mạnh cơ bắp (chống đẩy, squat, tạ hoặc dây kháng lực)',
  },
  {
    id: '2-17',
    entryId: '2-17',
    group: 'Vận động, giấc ngủ và ánh sáng',
    mod: 'Cơ thể',
    text: 'Không ngồi liền nhiều giờ mà không đứng dậy đi lại',
  },
  {
    id: '2-13',
    entryId: '2-13',
    group: 'Vận động, giấc ngủ và ánh sáng',
    mod: 'Cơ thể',
    text: 'Mỗi đêm ngủ khoảng 7 giờ, giờ ngủ và giờ dậy tương đối cố định',
  },
  {
    id: '2-31',
    entryId: '2-31',
    group: 'Vận động, giấc ngủ và ánh sáng',
    mod: 'Cơ thể',
    text: 'Ban ngày có ra ngoài đón ánh sáng tự nhiên, không ở trong phòng kín cả ngày',
  },
  {
    id: '2-32',
    entryId: '2-32',
    group: 'Vận động, giấc ngủ và ánh sáng',
    mod: 'Cơ thể',
    text: 'Giữ cân nặng trong khoảng hợp lý (BMI khoảng 20–25)',
    hint: 'BMI = Cân nặng (kg) ÷ [Chiều cao (m)]²',
  },
  {
    id: '2-10',
    entryId: '2-10',
    group: 'Vận động, giấc ngủ và ánh sáng',
    mod: 'Cơ thể',
    text: 'Đánh răng kỹ, làm sạch kẽ răng mỗi ngày bằng chỉ nha khoa/tăm nước; mất răng thì đi khám sớm',
  },
  {
    id: '1-13',
    entryId: '1-13',
    group: 'Vận động, giấc ngủ và ánh sáng',
    mod: 'Cơ thể',
    text: 'Có tập thăng bằng và sức mạnh chân; lắp tay vịn và chống trượt ở phòng tắm, cầu thang',
    when: (p) => ageAtLeast(p, 60),
  },

  // 4. An toàn giao thông và trong nhà
  {
    id: '1-1',
    entryId: '1-1',
    group: 'An toàn giao thông và trong nhà',
    mod: 'Cơ thể',
    text: 'Đi ô tô luôn thắt dây an toàn, cả ghế trước lẫn ghế sau',
  },
  {
    id: '1-9',
    entryId: '1-9',
    group: 'An toàn giao thông và trong nhà',
    mod: 'Cơ thể',
    text: 'Lái xe không vượt tốc độ, không uống rượu bia trước khi lái, không nhìn điện thoại',
    hint: 'Không lái xe có thể chọn Bỏ qua.',
  },
  {
    id: '1-2',
    entryId: '1-2',
    group: 'An toàn giao thông và trong nhà',
    mod: 'Cơ thể',
    text: 'Đi xe máy, xe đạp điện luôn đội mũ bảo hiểm đạt chuẩn và cài chặt quai',
    hint: 'Không đi xe máy/xe điện có thể chọn Bỏ qua.',
  },
  {
    id: '1-6',
    entryId: '1-6',
    group: 'An toàn giao thông và trong nhà',
    mod: 'Cơ thể',
    text: 'Không đẩy xe đạp điện/xe máy điện vào hành lang chung, không sạc pin trong phòng kín qua đêm',
    hint: 'Không dùng xe điện có thể chọn Bỏ qua.',
  },
  {
    id: '1-3',
    entryId: '1-3',
    group: 'An toàn giao thông và trong nhà',
    mod: 'Cơ thể',
    text: 'Nhà có lắp thiết bị báo khói (và báo khí CO nếu có đun than/gas trong phòng kín)',
  },
  {
    id: '1-4',
    entryId: '1-4',
    group: 'An toàn giao thông và trong nhà',
    mod: 'Cơ thể',
    text: 'Ống dẫn gas và bếp gas được kiểm tra, thay đúng hạn; không tự ý tháo sửa đường ống gas',
    hint: 'Nhà dùng bếp điện hoàn toàn có thể chọn Bỏ qua.',
  },
  {
    id: '1-5',
    entryId: '1-5',
    group: 'An toàn giao thông và trong nhà',
    mod: 'Cơ thể',
    text: 'Tuyệt đối không hái, không mua, không ăn nấm mọc hoang không rõ nguồn gốc',
  },
  {
    id: '1-30',
    entryId: '1-30',
    group: 'An toàn giao thông và trong nhà',
    mod: 'Cơ thể',
    text: 'Dùng bao cao su suốt quá trình khi quan hệ với bạn tình không cố định',
    hint: 'Không thuộc trường hợp này có thể chọn Bỏ qua.',
  },
  {
    id: '1-10',
    entryId: '1-10',
    group: 'An toàn giao thông và trong nhà',
    mod: 'Cơ thể',
    text: 'Trẻ nhỏ đi ô tô luôn ngồi ghế an toàn riêng, không bế trên tay',
    hint: 'Áp dụng cho trẻ dưới 4 tuổi (trẻ lớn hơn có thể chọn Bỏ qua).',
    when: hasYoungChild,
  },
  {
    id: '1-11',
    entryId: '1-11',
    group: 'An toàn giao thông và trong nhà',
    mod: 'Cơ thể',
    text: 'Cửa sổ và ban công nhà cao tầng đã lắp chốt chặn hoặc lưới/lan can an toàn cho trẻ',
    when: hasYoungChild,
  },

  // 5. Dùng thuốc an toàn
  {
    id: '34-1',
    entryId: '34-1',
    group: 'Dùng thuốc an toàn',
    mod: 'Cơ thể',
    text: 'Trước khi uống cùng lúc hai loại thuốc cảm hoặc giảm đau, luôn đọc kỹ bảng thành phần (tránh trùng paracetamol)',
  },
  {
    id: '34-7',
    entryId: '34-7',
    group: 'Dùng thuốc an toàn',
    mod: 'Cơ thể',
    text: 'Cảm cúm thông thường không tự mua hoặc đòi bác sĩ kê kháng sinh',
  },
  {
    id: '34-11',
    entryId: '34-11',
    group: 'Dùng thuốc an toàn',
    mod: 'Cơ thể',
    text: 'Khi đang dùng kháng sinh nhóm cephalosporin hoặc metronidazol (và 1 tuần sau đó), tuyệt đối không uống rượu bia',
  },
  {
    id: '2-12',
    entryId: '2-12',
    group: 'Dùng thuốc an toàn',
    mod: 'Cơ thể',
    text: 'Nếu có tăng huyết áp hoặc mỡ máu cao, đang uống thuốc đều đặn đúng chỉ định bác sĩ',
    hint: 'Không mắc các bệnh này có thể chọn Bỏ qua.',
  },

  // 6. Tầm soát và vaccine
  {
    id: '1-7',
    entryId: '1-7',
    group: 'Tầm soát và vaccine',
    mod: 'Cơ thể',
    text: 'Đã đo huyết áp trong vòng 1 năm gần đây; nếu cao thì đang kiểm soát theo chỉ định',
  },
  {
    id: '1-8',
    entryId: '1-8',
    group: 'Tầm soát và vaccine',
    mod: 'Cơ thể',
    text: 'Đã xét nghiệm đường huyết lúc đói (đặc biệt khi thừa cân từ 35 tuổi trở lên)',
    hint: 'Nếu không thừa cân có thể chọn Bỏ qua.',
    when: (p) => ageAtLeast(p, 35),
  },
  {
    id: '1-14',
    entryId: '1-14',
    group: 'Tầm soát và vaccine',
    mod: 'Cơ thể',
    text: 'Đã kiểm tra tình trạng miễn dịch/lịch sử tiêm viêm gan B và tiêm bổ sung nếu cần',
  },
  {
    id: '1-23',
    entryId: '1-23',
    group: 'Tầm soát và vaccine',
    mod: 'Cơ thể',
    text: 'Đã từng xét nghiệm vi khuẩn dạ dày Helicobacter pylori (HP)',
  },
  {
    id: '1-16',
    entryId: '1-16',
    group: 'Tầm soát và vaccine',
    mod: 'Cơ thể',
    text: 'Đã tiêm vaccine HPV phòng ung thư cổ tử cung',
    when: (p) => p.sex === 'f',
  },
  {
    id: '1-18',
    entryId: '1-18',
    group: 'Tầm soát và vaccine',
    mod: 'Cơ thể',
    text: 'Đã thực hiện tầm soát ung thư cổ tử cung (xét nghiệm HPV hoặc Pap smear)',
    when: (p) => p.sex === 'f' && ageAtLeast(p, 30),
  },
  {
    id: '1-17',
    entryId: '1-17',
    group: 'Tầm soát và vaccine',
    mod: 'Cơ thể',
    text: 'Đã chụp nhũ ảnh tầm soát ung thư vú trong 2 năm gần đây',
    when: (p) => p.sex === 'f' && ageAtLeast(p, 40),
  },
  {
    id: '1-19',
    entryId: '1-19',
    group: 'Tầm soát và vaccine',
    mod: 'Cơ thể',
    text: 'Đã tầm soát ung thư đại trực tràng (xét nghiệm tìm máu ẩn trong phân hoặc nội soi đại tràng)',
    when: (p) => ageAtLeast(p, 45),
  },
  {
    id: '1-20',
    entryId: '1-20',
    group: 'Tầm soát và vaccine',
    mod: 'Cơ thể',
    text: 'Tiêm vaccine cúm mùa hằng năm',
    when: (p) => ageAtLeast(p, 60),
  },
  {
    id: '1-21',
    entryId: '1-21',
    group: 'Tầm soát và vaccine',
    mod: 'Cơ thể',
    text: 'Đã tiêm vaccine phòng bệnh zona thần kinh (giời leo)',
    when: (p) => ageAtLeast(p, 50),
  },
  {
    id: '1-22',
    entryId: '1-22',
    group: 'Tầm soát và vaccine',
    mod: 'Cơ thể',
    text: 'Đã tiêm vaccine phế cầu',
    when: (p) => ageAtLeast(p, 65),
  },
  {
    id: '1-39',
    entryId: '1-39',
    group: 'Tầm soát và vaccine',
    mod: 'Cơ thể',
    text: 'Đã đo mật độ xương (DXA) để tầm soát loãng xương',
    when: (p) => p.sex === 'f' && ageAtLeast(p, 65),
  },

  // 7. Sơ cứu & Khẩn cấp (đã bản địa hóa số 115 / 114 tại VN)
  {
    id: '13-1',
    entryId: '13-1',
    group: 'Kiến thức sơ cứu khẩn cấp',
    mod: 'Sơ cứu',
    text: 'Thấy người ngã gục, gọi không đáp, không thở bình thường: biết phải lập tức ép tim ngoài lồng ngực và nhờ người gọi 115 + tìm máy AED',
  },
  {
    id: '13-3',
    entryId: '13-3',
    group: 'Kiến thức sơ cứu khẩn cấp',
    mod: 'Sơ cứu',
    text: 'Biết khi đột ngột méo miệng, yếu một bên tay, nói ngọng phải gọi ngay cấp cứu 115 (tại VN; sách gốc ghi 120 ở TQ), không tự lái xe đi',
  },
  {
    id: '13-7',
    entryId: '13-7',
    group: 'Kiến thức sơ cứu khẩn cấp',
    mod: 'Sơ cứu',
    text: 'Biết khi đau đè nặng/thắt ngực quá 15 phút không đỡ phải gọi ngay cấp cứu 115 (tại VN; sách gốc ghi 120 ở TQ)',
  },
  {
    id: '13-26',
    entryId: '13-26',
    group: 'Kiến thức sơ cứu khẩn cấp',
    mod: 'Sơ cứu',
    text: 'Biết cách vỗ lưng xen kẽ ấn bụng (Heimlich) khi người lớn/trẻ > 1 tuổi bị hóc nghẹn',
  },
  {
    id: '13-14',
    entryId: '13-14',
    group: 'Kiến thức sơ cứu khẩn cấp',
    mod: 'Sơ cứu',
    text: 'Biết khi bị bỏng phải xả ngay nước mát đang chảy 20 phút, không bôi kem đánh răng hay nước mắm',
  },
  {
    id: '13-13',
    entryId: '13-13',
    group: 'Kiến thức sơ cứu khẩn cấp',
    mod: 'Sơ cứu',
    text: 'Biết khi bị chó, mèo cắn hoặc cào rách da phải xả nước xà phòng 15 phút và đi tiêm phòng dại ngay trong ngày',
  },
  {
    id: '13-20',
    entryId: '13-20',
    group: 'Kiến thức sơ cứu khẩn cấp',
    mod: 'Sơ cứu',
    text: 'Biết khi uống nhầm chất tẩy rửa, thuốc trừ sâu tuyệt đối không tự gây nôn, mang theo vỏ chai tới bệnh viện',
  },
  {
    id: '13-24',
    entryId: '13-24',
    group: 'Kiến thức sơ cứu khẩn cấp',
    mod: 'Sơ cứu',
    text: 'Biết khi cháy nhà phải cúi sát đất, sờ cửa trước khi mở, đi thang bộ không đi thang máy và gọi 114',
  },
  {
    id: '13-43',
    entryId: '13-43',
    group: 'Kiến thức sơ cứu khẩn cấp',
    mod: 'Sơ cứu',
    text: 'Biết cách xử trí hóc dị vật cho trẻ dưới 1 tuổi (vỗ lưng 5 cái + ấn ngực 5 cái)',
    when: (p) => p.infantUnder3,
  },

  // 8. Sức lực và tinh thần
  {
    id: '3-1',
    entryId: '3-1',
    group: 'Sức lực và tinh thần',
    mod: 'Sức lực & Tinh thần',
    text: 'Đã tắt thông báo không cần thiết trên điện thoại; lúc làm việc đặt điện thoại ngoài tầm mắt',
  },
  {
    id: '3-2',
    entryId: '3-2',
    group: 'Sức lực và tinh thần',
    mod: 'Sức lực & Tinh thần',
    text: 'Cuối tuần vẫn giữ giờ thức dậy gần giống ngày thường',
  },
  {
    id: '3-4',
    entryId: '3-4',
    group: 'Sức lực và tinh thần',
    mod: 'Sức lực & Tinh thần',
    text: 'Sau 14 giờ chiều không uống cà phê hoặc trà đặc',
  },
  {
    id: '3-9',
    entryId: '3-9',
    group: 'Sức lực và tinh thần',
    mod: 'Sức lực & Tinh thần',
    text: 'Không thức khuya để chơi game hay lướt video ngắn',
  },
  {
    id: '3-8',
    entryId: '3-8',
    group: 'Sức lực và tinh thần',
    mod: 'Sức lực & Tinh thần',
    text: 'Một tiếng trước khi ngủ hạn chế tối đa nhìn màn hình điện thoại',
  },
  {
    id: '3-20',
    entryId: '3-20',
    group: 'Sức lực và tinh thần',
    mod: 'Sức lực & Tinh thần',
    text: 'Không có thói quen lướt mạng xã hội hằng ngày để so sánh cuộc sống của người cùng lứa',
  },
  {
    id: '3-13',
    entryId: '3-13',
    group: 'Sức lực và tinh thần',
    mod: 'Sức lực & Tinh thần',
    text: 'Tổng thời gian làm việc mỗi tuần nhìn chung không vượt quá 50 giờ',
    hint: 'Chưa đi làm hoặc đã nghỉ hưu có thể chọn Bỏ qua.',
  },
  {
    id: '3-16',
    entryId: '3-16',
    group: 'Sức lực và tinh thần',
    mod: 'Sức lực & Tinh thần',
    text: 'Có thể thẳng thắn nói «không» với những yêu cầu làm bạn hao mòn sức lực',
  },
  {
    id: '22-9',
    entryId: '22-9',
    group: 'Sức lực và tinh thần',
    mod: 'Sức lực & Tinh thần',
    text: 'Duy trì gặp gỡ trực tiếp bạn bè, người thân định kỳ, không đợi lúc tụt tâm trạng mới tìm',
  },

  // 9. Tiền bạc
  {
    id: '5-1',
    entryId: '5-1',
    group: 'Tiền bạc & Phòng rủi ro tài chính',
    mod: 'Tiền bạc',
    text: 'Đã rà soát và tắt hết các gói dịch vụ gia hạn tự động không dùng đến',
  },
  {
    id: '5-2',
    entryId: '5-2',
    group: 'Tiền bạc & Phòng rủi ro tài chính',
    mod: 'Tiền bạc',
    text: 'Mỗi năm có rà soát quyết toán thuế thu nhập cá nhân và đăng ký đủ giảm trừ gia cảnh/người phụ thuộc',
    hint: 'Chưa có thu nhập chịu thuế có thể chọn Bỏ qua.',
    vnContextHint: 'Tại VN kiểm tra qua ứng dụng eTax Mobile (quyết toán thuế & người phụ thuộc); mục gốc trong sách dẫn quy định khấu trừ bổ sung của Trung Quốc.',
  },
  {
    id: '5-7',
    entryId: '5-7',
    group: 'Tiền bạc & Phòng rủi ro tài chính',
    mod: 'Tiền bạc',
    text: 'Không trả mức tối thiểu thẻ tín dụng, không mở vay tiêu dùng/trả góp lãi suất ẩn cao',
  },
  {
    id: '5-27',
    entryId: '5-27',
    group: 'Tiền bạc & Phòng rủi ro tài chính',
    mod: 'Tiền bạc',
    text: 'Đã tích lũy quỹ dự phòng bằng 3–6 tháng sinh hoạt phí, có thể rút ngay khi cần',
  },
  {
    id: '5-6',
    entryId: '5-6',
    group: 'Tiền bạc & Phòng rủi ro tài chính',
    mod: 'Tiền bạc',
    text: 'Thấy lời mời «lợi nhuận cao», «bảo đảm vốn», «chắc chắn lãi» là lập tức tránh xa',
  },
  {
    id: '5-13',
    entryId: '5-13',
    group: 'Tiền bạc & Phòng rủi ro tài chính',
    mod: 'Tiền bạc',
    text: 'Đã đăng ký liên kết tài khoản dùng chung gia đình trên ứng dụng BHYT (chỉ dành cho người sống tại Trung Quốc)',
    cnInstitutionOnly: true,
    vnContextHint: 'BHYT tại Việt Nam không có tài khoản cá nhân dùng chung gia đình; mục này mặc định ẩn với người sống ở VN.',
  },
  {
    id: '5-26',
    entryId: '5-26',
    group: 'Tiền bạc & Phòng rủi ro tài chính',
    mod: 'Tiền bạc',
    text: 'Nếu lái ô tô, đã mua đủ bảo hiểm trách nhiệm dân sự bên thứ ba (gồm cả mức tự nguyện bổ sung)',
    hint: 'Không có ô tô có thể chọn Bỏ qua.',
    vnContextHint: 'Tại VN gồm BH TNDS bắt buộc chủ xe cơ giới + gói TNDS tự nguyện nâng hạn mức bồi thường; mục gốc dẫn hạn mức của Trung Quốc.',
  },
  {
    id: '5-40',
    entryId: '5-40',
    group: 'Tiền bạc & Phòng rủi ro tài chính',
    mod: 'Tiền bạc',
    text: 'Nếu trong nhà có người phụ thuộc thu nhập của bạn, đã có phương án bảo hiểm nhân thọ thuần bảo vệ (định kỳ)',
    hint: 'Không có người phụ thuộc tài chính có thể chọn Bỏ qua.',
  },
  {
    id: '5-17',
    entryId: '5-17',
    group: 'Tiền bạc & Phòng rủi ro tài chính',
    mod: 'Tiền bạc',
    text: 'Khoản đầu tư dài hạn ưu tiên quỹ chỉ số rộng chi phí thấp thay vì lướt sóng cổ phiếu đơn lẻ hay quỹ chủ động phí cao',
    hint: 'Chưa đầu tư có thể chọn Bỏ qua.',
  },

  // 10. Tài khoản & Phòng lừa đảo
  {
    id: '14-1',
    entryId: '14-1',
    group: 'Tài khoản số & Phòng lừa đảo',
    mod: 'Tài khoản & Phòng lừa đảo',
    text: 'Email chính, tài khoản ngân hàng/ví điện tử và mạng xã hội đều đã bật xác minh hai bước (2FA)',
  },
  {
    id: '14-2',
    entryId: '14-2',
    group: 'Tài khoản số & Phòng lừa đảo',
    mod: 'Tài khoản & Phòng lừa đảo',
    text: 'Email chính dùng mật khẩu riêng biệt, không dùng trùng ở các trang web khác',
  },
  {
    id: '14-3',
    entryId: '14-3',
    group: 'Tài khoản số & Phòng lừa đảo',
    mod: 'Tài khoản & Phòng lừa đảo',
    text: 'Điện thoại có mật khẩu khóa màn hình mạnh và thẻ SIM đã đặt mã PIN',
  },
  {
    id: '8-4',
    entryId: '8-4',
    group: 'Tài khoản số & Phòng lừa đảo',
    mod: 'Tài khoản & Phòng lừa đảo',
    text: 'Khi người thân gọi video/điện thoại nhờ chuyển tiền gấp, luôn cúp máy và gọi lại số cũ trong danh bạ để xác nhận',
  },
  {
    id: '8-8',
    entryId: '8-8',
    group: 'Tài khoản số & Phòng lừa đảo',
    mod: 'Tài khoản & Phòng lừa đảo',
    text: 'Tuyệt đối không cho người khác mượn hoặc thuê thẻ ngân hàng, SIM điện thoại, tài khoản thanh toán',
  },
  {
    id: '8-9',
    entryId: '8-9',
    group: 'Tài khoản số & Phòng lừa đảo',
    mod: 'Tài khoản & Phòng lừa đảo',
    text: 'Đã từng tự kiểm tra báo cáo tín dụng cá nhân để chắc chắn không bị đứng tên khoản vay/thẻ lạ',
    vnContextHint: 'Tại VN tra miễn phí 1 lần/năm qua Cổng thông tin CIC (cic.gov.vn); mục gốc trong sách ghi 2 lần/năm tại Trung Quốc.',
  },
  {
    id: '8-17',
    entryId: '8-17',
    group: 'Tài khoản số & Phòng lừa đảo',
    mod: 'Tài khoản & Phòng lừa đảo',
    text: 'Trước khi ký bất kỳ văn bản nào luôn đọc hết nội dung, tuyệt đối không ký giấy trắng hay ký thay',
  },
];

export function isProfileReadyForSelfCheck(p: UserProfile): boolean {
  return isValidAge(p.age) && (p.sex === 'm' || p.sex === 'f');
}

export function getActiveSelfCheckQuestions(
  profile: UserProfile,
  state: SelfCheckState
): SelfCheckQuestion[] {
  const disabledSet = new Set(state.disabledMods);
  const ready = isProfileReadyForSelfCheck(profile);
  return SELFCHECK_QUESTIONS.filter((q) => {
    if (disabledSet.has(q.mod)) return false;
    if (q.cnInstitutionOnly && !state.includeCnInstitution) return false;
    if (q.when) {
      if (!ready) return false;
      return q.when(profile);
    }
    return true;
  });
}

const RATIO_ORDER = { 'rat-cao': 0, cao: 1, 'binh-thuong': 2 } as const;
const LEVEL_ORDER = { lon: 0, vua: 1, nho: 2 } as const;
const WILL_ORDER = { khong: 0, chut: 1, co: 2 } as const;
const GRADE_ORDER = { A: 0, B: 1, C: 2 } as const;

export function compareEntriesWithinSameLens(a: CorpusIndexEntry, b: CorpusIndexEntry): number {
  return (
    RATIO_ORDER[a.ratio] - RATIO_ORDER[b.ratio] ||
    LEVEL_ORDER[a.costTags.level] - LEVEL_ORDER[b.costTags.level] ||
    WILL_ORDER[a.costTags.will] - WILL_ORDER[b.costTags.will] ||
    GRADE_ORDER[a.grade] - GRADE_ORDER[b.grade] ||
    a.costScore - b.costScore
  );
}

export interface SelfCheckMissedItem {
  question: SelfCheckQuestion;
  entry: CorpusIndexEntry;
}

export interface SelfCheckReport {
  answeredCount: number;
  doneCount: number;
  missedCount: number;
  donePercent: number;
  highValueMissedCount: number;
  oneTimeMissedCount: number;
  freeOneTimeCount: number;
  disputedMissedCount: number;
  groupBars: Array<{ group: string; mod: SelfCheckMod; done: number; total: number; pct: number }>;
  /** Top 1–2 priorities STRICTLY separated per benefit lens (never cross-ranking different scales) */
  topByLens: Record<BenefitLens, SelfCheckMissedItem[]>;
  pilesByWill: Record<WillTag, SelfCheckMissedItem[]>;
  doneItems: Array<{ question: SelfCheckQuestion; entry: CorpusIndexEntry }>;
}

export function buildSelfCheckReport(
  profile: UserProfile,
  state: SelfCheckState,
  entryMap: Map<string, CorpusIndexEntry>
): SelfCheckReport {
  const active = getActiveSelfCheckQuestions(profile, state);
  const missed: SelfCheckMissedItem[] = [];
  const doneItems: Array<{ question: SelfCheckQuestion; entry: CorpusIndexEntry }> = [];

  for (const q of active) {
    const entry = entryMap.get(q.entryId);
    if (!entry) continue;
    const ans: SelfCheckAnswer | undefined = state.answers[q.id];
    if (ans === 'n') missed.push({ question: q, entry });
    else if (ans === 'y') doneItems.push({ question: q, entry });
  }

  const groupMap = new Map<string, { mod: SelfCheckMod; done: number; total: number }>();
  for (const item of doneItems) {
    const g = groupMap.get(item.question.group) || { mod: item.question.mod, done: 0, total: 0 };
    g.done++;
    g.total++;
    groupMap.set(item.question.group, g);
  }
  for (const item of missed) {
    const g = groupMap.get(item.question.group) || { mod: item.question.mod, done: 0, total: 0 };
    g.total++;
    groupMap.set(item.question.group, g);
  }

  const groupBars = [...groupMap.entries()]
    .map(([group, v]) => ({
      group,
      mod: v.mod,
      done: v.done,
      total: v.total,
      pct: v.total ? v.done / v.total : 1,
    }))
    .sort((a, b) => a.pct - b.pct || b.total - a.total);

  // Separate strictly by 4 benefit lenses
  const topByLens: Record<BenefitLens, SelfCheckMissedItem[]> = {
    'tu-vong': [],
    tien: [],
    'thoi-gian': [],
    'tu-do': [],
  };
  for (const item of missed) {
    topByLens[item.entry.costTags.lens].push(item);
  }
  for (const lens of Object.keys(topByLens) as BenefitLens[]) {
    topByLens[lens].sort((a, b) => compareEntriesWithinSameLens(a.entry, b.entry));
    topByLens[lens] = topByLens[lens].slice(0, 2);
  }

  // Group missed items into 3 willpower piles
  const pilesByWill: Record<WillTag, SelfCheckMissedItem[]> = {
    khong: [],
    chut: [],
    co: [],
  };
  for (const item of missed) {
    pilesByWill[item.entry.costTags.will].push(item);
  }
  for (const w of Object.keys(pilesByWill) as WillTag[]) {
    pilesByWill[w].sort((a, b) => compareEntriesWithinSameLens(a.entry, b.entry));
  }

  const answeredCount = doneItems.length + missed.length;
  const oneTime = missed.filter((x) => x.entry.costTags.will === 'khong');

  return {
    answeredCount,
    doneCount: doneItems.length,
    missedCount: missed.length,
    donePercent: answeredCount ? Math.round((doneItems.length / answeredCount) * 100) : 0,
    highValueMissedCount: missed.filter((x) => x.entry.ratio !== 'binh-thuong').length,
    oneTimeMissedCount: oneTime.length,
    freeOneTimeCount: oneTime.filter((x) => x.entry.costTags.money === '0').length,
    disputedMissedCount: missed.filter((x) => x.entry.dispute).length,
    groupBars,
    topByLens,
    pilesByWill,
    doneItems,
  };
}
