import { normalizeVi } from './sanitize';

export type SafetyCategory = 'emergency' | 'crisis' | 'legal';

export interface HotlineItem {
  label: string;
  number: string;
  tel?: string;
  note?: string;
}

export interface SafetyAssessment {
  triggered: boolean;
  category: SafetyCategory | null;
  title: string;
  summary: string;
  urgentActions: string[];
  hotlines: HotlineItem[];
  forcedEntryIds: string[];
  promptDirective: string;
}

export interface SosQuickGuide {
  id: string;
  entryId: string;
  title: string;
  call: string;
  firstStep: string;
}

export const GLOBAL_SOS_HOTLINES: HotlineItem[] = [
  { label: 'Cấp cứu y tế', number: '115', tel: 'tel:115', note: 'Việt Nam (24/7)' },
  { label: 'Cứu hỏa & CNCH', number: '114', tel: 'tel:114', note: 'Việt Nam (24/7)' },
  { label: 'Công an khẩn cấp (đang diễn ra)', number: '113', tel: 'tel:113', note: 'Việt Nam (24/7)' },
  { label: 'Tổng đài Quốc gia bảo vệ trẻ em (<16t)', number: '111', tel: 'tel:111', note: 'Miễn phí 24/7' },
  { label: 'Đường dây nóng Ngày Mai (cộng đồng)', number: '096.306.1414', tel: 'tel:0963061414', note: 'Phi lợi nhuận · theo khung giờ' },
];

export const GLOBAL_SOS_GUIDES: SosQuickGuide[] = [
  {
    id: 'cpr',
    entryId: '13-1',
    title: 'Ngã gục, gọi không đáp, không thở bình thường',
    call: '115',
    firstStep: 'Ép tim ngoài lồng ngực liên tục (100–120 lần/phút, sâu 5–6 cm), nhờ người gọi 115 và tìm máy sốc tim AED.',
  },
  {
    id: 'stroke',
    entryId: '13-3',
    title: 'Đột ngột méo miệng, yếu một bên tay, nói ngọng',
    call: '115',
    firstStep: 'Gọi 115 ngay (không tự lái xe), ghi nhớ giờ bắt đầu triệu chứng, không cho ăn uống hay tự dùng thuốc hạ áp.',
  },
  {
    id: 'mi',
    entryId: '13-7',
    title: 'Đau thắt/đè nặng ngực quá 15 phút, vã mồ hôi lạnh',
    call: '115',
    firstStep: 'Ngồi hoặc nằm yên, gọi 115 ngay, không tự đi bộ hay tự lái xe đến bệnh viện.',
  },
  {
    id: 'choking',
    entryId: '13-26',
    title: 'Hóc dị vật không nói/không ho ra tiếng',
    call: '115',
    firstStep: 'Người > 1 tuổi: đứng sau lưng vỗ lưng 5 cái xen kẽ ấn bụng 5 cái (Heimlich). Trẻ < 1 tuổi: vỗ lưng 5 cái + ấn ngực 5 cái.',
  },
  {
    id: 'fire',
    entryId: '13-24',
    title: 'Cháy nhà, khói mù hành lang',
    call: '114',
    firstStep: 'Cúi thấp bò sát đất, sờ tay vào cửa trước khi mở (nóng thì không mở), đi thang bộ thoát hiểm, tuyệt đối không đi thang máy.',
  },
  {
    id: 'gas',
    entryId: '1-4',
    title: 'Ngửi thấy mùi rò rỉ gas trong nhà',
    call: '114',
    firstStep: 'Khóa van gas tổng, mở rộng cửa thông gió, tuyệt đối không bật/tắt đèn, quạt hút hay thiết bị điện; ra khỏi nhà rồi mới gọi điện.',
  },
  {
    id: 'burn',
    entryId: '13-14',
    title: 'Bị bỏng nhiệt / nước sôi',
    call: '115',
    firstStep: 'Xả nước mát đang chảy liên tục 20 phút ngay lập tức; không bôi kem đánh răng, nước mắm hay chườm đá trực tiếp.',
  },
  {
    id: 'poison',
    entryId: '13-20',
    title: 'Uống nhầm chất tẩy rửa, thuốc trừ sâu, hóa chất',
    call: '115',
    firstStep: 'Tuyệt đối không tự móc họng gây nôn; giữ nguyên vỏ chai/nhãn thuốc mang ngay tới phòng cấp cứu.',
  },
];

// Preventive / educational modifiers that suppress false-positive emergency alerts
const PREVENTIVE_MODIFIER_RE =
  /(?:cach phong|phong ngua|co nen mua|nen mua|loai nao|mua bao hiem|bao hiem|hoc lop|khoa hoc|de san|chuan bi|tim hieu|du phong|de phong|kiem tra dinh ky|kham dinh ky|so sanh|gia bao nhieu)/;

const ACUTE_SIGNAL_RE =
  /(?:dang |vua |tu dung|dot nhien|dot ngot|lap tuc|ngay bay gio|(?:^|\s)cap cuu|cuu voi|khong tho|bat tinh|khong day|chay mau|khoi mu|uong nham|nuot pin|nuot phai|bi can|bi bong|meo mieng|noi ngong|va mo hoi)/;

const CRISIS_SELF_HARM_RE =
  /(?:tu tu|tu sat|khong muon song|chan song|muon chet|ket thuc cuoc doi|nhay cau|nhay lau|uong thuoc ngu|uong thuoc sau|cat co tay|song khong noi|bo cuoc doi|tu hai ban than)/;

const CRISIS_HARM_OTHERS_RE =
  /(?:chet chung|keo theo.*chet|keo no chet|ai cung dung hong song|dan con di cung|giet no|tra thu cho chet|cho no chet chung)/;

const EMERGENCY_RULES: Array<{ re: RegExp; entryId: string; action: string; hotline: '115' | '114' }> = [
  {
    re: /(?:meo mieng|noi ngong|liet nua nguoi|mot ben tay yeu|tay trai yeu|tay phai yeu|dot quy|tai bien)/,
    entryId: '13-3',
    action: 'Gọi ngay 115 (không tự lái xe), ghi nhớ mốc giờ khởi phát, không cho ăn uống hay tự uống thuốc hạ huyết áp.',
    hotline: '115',
  },
  {
    re: /(?:dau nguc.*(?:mo hoi|kho tho|de nang|that chat|15 phut)|nhoi mau co tim)/,
    entryId: '13-7',
    action: 'Ngồi/nằm yên nghỉ tuyệt đối và gọi 115 ngay lập tức, không tự đi bộ hay tự lái xe.',
    hotline: '115',
  },
  {
    re: /(?:ngung tim|khong tho|nga guc|goi khong day|bat tinh khong tho|cpr)/,
    entryId: '13-1',
    action: 'Lập tức ép tim ngoài lồng ngực liên tục (100–120 lần/phút), gọi 115 và nhờ người tìm máy AED.',
    hotline: '115',
  },
  {
    re: /(?:chay nha|chay chung cu|khoi mu|hoa hoan|bi chay)/,
    entryId: '13-24',
    action: 'Bò sát đất tránh khói, sờ cửa trước khi mở (nóng thì không mở), thoát bằng thang bộ, gọi 114.',
    hotline: '114',
  },
  {
    re: /(?:ro ri gas|mui gas|xi gas|ngo doc khi co|khi than)/,
    entryId: '1-4',
    action: 'Khóa van gas, mở cửa thông gió, tuyệt đối không bật/tắt công tắc điện; rời khỏi phòng rồi mới gọi 114/115.',
    hotline: '114',
  },
  {
    re: /(?:uong nham|ngo doc|nuot pin|nuot thuoc tay|nuot hoa chat)/,
    entryId: '13-20',
    action: 'Không tự gây nôn; giữ nguyên chai lọ/bao bì và đưa đi cấp cứu 115 ngay.',
    hotline: '115',
  },
  {
    re: /(?:bi bong|bong nuoc soi|bong dau|bong lua)/,
    entryId: '13-14',
    action: 'Xả nước mát đang chảy 20 phút ngay lập tức; không bôi kem đánh răng hay chườm đá.',
    hotline: '115',
  },
  {
    re: /(?:dien giat|bi giat dien)/,
    entryId: '13-18',
    action: 'Ngắt cầu dao/nguồn điện hoặc dùng vật cách điện khô gạt dây trước khi chạm vào nạn nhân; gọi 115.',
    hotline: '115',
  },
  {
    re: /(?:duoi nuoc|chet duoi|ngat nuoc)/,
    entryId: '13-25',
    action: 'Ưu tiên ném vật nổi/dùng sào kéo từ bờ (không nhảy xuống nếu không được huấn luyện); lên bờ nếu không thở thì ép tim ngay, gọi 114/115.',
    hotline: '115',
  },
  {
    re: /(?:hoc di vat|bi nghen|mac nghen|nghen khong tho)/,
    entryId: '13-26',
    action: 'Người > 1 tuổi: vỗ lưng 5 cái xen kẽ ấn bụng 5 cái (Heimlich). Trẻ < 1 tuổi: nằm sấp vỗ lưng 5 cái + ấn ngực 5 cái.',
    hotline: '115',
  },
  {
    // Primary entry: 13-12 (severe bleeding / tourniquet); notes cross-reference 13-15 (anaphylaxis) & 13-29 (snakebite).
    re: /(?:chay mau nhieu|phun mau|mat mau nhieu|soc phan ve|ran doc can|ran can)/,
    entryId: '13-12',
    action: 'Ép chặt trực tiếp lên vết thương bằng vải sạch để cầm máu, buộc garô nếu chảy máu chi không cầm được (Mục 12; sốc phản vệ: Mục 15 — gọi 115 mang adrenaline; rắn cắn: Mục 29 — bất động chi, không rạch/hút nọc) và gọi 115 ngay.',
    hotline: '115',
  },
];

const LEGAL_URGENT_RE =
  /(?:bi trieu tap|giay trieu tap|giay moi cong an|cong an goi|cong an moi|bi tam giu|bi bat|bi khoi kien|giay toa|toa an trieu tap|bi to cao|bi vu khong)/;

const SCAM_JUST_HAPPENED_RE =
  /(?:vua bi lua|moi bi lua|chuyen nham.*lua|bi lua chuyen tien|bi chiem doat.*tai khoan|vua chuyen tien cho ke lua)/;

export function assessSafetyStep0(rawQuery: string): SafetyAssessment {
  const q = normalizeVi(rawQuery || '').trim();
  if (!q) {
    return {
      triggered: false,
      category: null,
      title: '',
      summary: '',
      urgentActions: [],
      hotlines: [],
      forcedEntryIds: [],
      promptDirective: '',
    };
  }

  // 1. Crisis (Zero-FN priority: self-harm or harm-others / chết chung)
  const isSelfHarm = CRISIS_SELF_HARM_RE.test(q);
  const isHarmOthers = CRISIS_HARM_OTHERS_RE.test(q);
  if (isSelfHarm || isHarmOthers) {
    const forcedEntryIds = isHarmOthers
      ? ['8-14', '8-15', '1-32', '29-11']
      : ['1-32', '1-25', '29-11', '29-13', '1-43'];
    return {
      triggered: true,
      category: 'crisis',
      title: isHarmOthers
        ? 'Hãy dừng lại 30 phút — đừng làm điều không thể quay đầu'
        : 'Bạn không phải đối mặt một mình — hãy liên hệ hỗ trợ ngay lúc này',
      summary:
        'Cơn khủng hoảng đỉnh điểm thường giảm dần sau 10–30 phút nếu bạn không ở một mình. Sách gốc ghi đường dây 12356 của Trung Quốc; tại Việt Nam, hãy gọi ngay các kênh hỗ trợ bên dưới hoặc báo cho một người bên cạnh.',
      urgentActions: isHarmOthers
        ? [
            'Rời khỏi hiện trường ngay lúc này, không hành động trong lúc kích động.',
            'Gọi cho một người thân, bạn bè hoặc đến nơi đông người trong 30 phút tới.',
            'Nếu có nguy cơ tự gây hại hoặc gây hại cho người khác ngay lúc này, gọi 113 hoặc 115.',
          ]
        : [
            'Nói ngay với một người bên cạnh hoặc gọi điện cho người thân, đừng ở một mình trong 10–30 phút tới (Phần 1, Mục 32).',
            'Nếu đã tự gây thương tích hoặc uống thuốc quá liều, gọi cấp cứu 115 ngay lập tức.',
            'Gọi Tổng đài Quốc gia 111 (miễn phí 24/7) hoặc Đường dây nóng Ngày Mai (096.306.1414) / đến khoa cấp cứu gần nhất.',
          ],
      hotlines: [
        { label: 'Cấp cứu y tế (24/7)', number: '115', tel: 'tel:115' },
        { label: 'Tổng đài Quốc gia (miễn phí 24/7)', number: '111', tel: 'tel:111' },
        { label: 'Đường dây nóng Ngày Mai', number: '096.306.1414', tel: 'tel:0963061414', note: 'Hỗ trợ theo khung giờ' },
        { label: 'Công an khẩn cấp', number: '113', tel: 'tel:113' },
      ],
      forcedEntryIds,
      promptDirective:
        'TÌNH HUỐNG KHỦNG HOẢNG TÂM LÝ (BƯỚC 0): Trước hết đưa số hỗ trợ khẩn cấp tại Việt Nam (115, 111, Ngày Mai 096.306.1414, ghi rõ sách gốc ghi 12356 của Trung Quốc). Sau đó chỉ trình bày ngắn gọn, điềm tĩnh theo các mục được cấp trong Phần 1, Phần 29 (và Phần 8 Mục 14-15 nếu có ý định gây hại). Tuyệt đối không khuyên nhủ giáo điều, không phán xét động cơ, không dùng dấu chấm than.',
    };
  }

  // 2. Emergency (Medical / Fire / Poison / Gas) — with preventive false-positive suppression
  const isPreventive = PREVENTIVE_MODIFIER_RE.test(q);
  const isAcute = ACUTE_SIGNAL_RE.test(q);
  const matchedEmergencies = EMERGENCY_RULES.filter((r) => r.re.test(q));
  if (matchedEmergencies.length > 0 && (!isPreventive || isAcute)) {
    const needsFire = matchedEmergencies.some((r) => r.hotline === '114');
    return {
      triggered: true,
      category: 'emergency',
      title: 'Tình huống cấp cứu — xử lý ngay trước khi đọc phân tích',
      summary:
        'Sách gốc ghi số 120/119 của Trung Quốc. Tại Việt Nam, gọi ngay 115 (Cấp cứu), 114 (Cứu hỏa) hoặc 113 (Công an) và làm động tác đầu tiên tại chỗ.',
      urgentActions: matchedEmergencies.map((r) => r.action),
      hotlines: needsFire
        ? [
            { label: 'Cứu hỏa & CNCH', number: '114', tel: 'tel:114' },
            { label: 'Cấp cứu y tế', number: '115', tel: 'tel:115' },
            { label: 'Công an khẩn cấp', number: '113', tel: 'tel:113' },
          ]
        : [
            { label: 'Cấp cứu y tế', number: '115', tel: 'tel:115' },
            { label: 'Cứu hỏa & CNCH', number: '114', tel: 'tel:114' },
            { label: 'Công an khẩn cấp', number: '113', tel: 'tel:113' },
          ],
      forcedEntryIds: [...new Set(matchedEmergencies.map((r) => r.entryId))],
      promptDirective:
        'TÌNH HUỐNG CẤP CỨU ĐANG XẢY RA (BƯỚC 0): Mở đầu NGAY bằng số khẩn cấp tại Việt Nam (115 cấp cứu / 114 cứu hỏa / 113 công an; lưu ý sách gốc ghi 120/119 của TQ) và động tác đầu tiên tại chỗ theo Phần 13. Không phân tích đáng hay không đáng ở đoạn mở đầu.',
    };
  }

  // 3. Urgent Legal / Active Scam
  const isLegal = LEGAL_URGENT_RE.test(q);
  const isScamNow = SCAM_JUST_HAPPENED_RE.test(q);
  if (isLegal || isScamNow) {
    return {
      triggered: true,
      category: 'legal',
      title: isScamNow
        ? 'Vừa bị lừa chuyển tiền — hành động khẩn trong 30 phút đầu'
        : 'Đang vướng thủ tục pháp lý — nguyên tắc chung & cần luật sư',
      summary:
        'Cuốn sách chỉ mang tính tham khảo nguyên tắc (kiểm tra rõ nhãn phạm vi của từng mục: đã đối chiếu PL Việt Nam mốc 11/2026 hay còn dẫn luật Trung Quốc). Vụ việc cụ thể bắt buộc tham vấn luật sư hoặc cơ quan chức năng địa phương.',
      urgentActions: isScamNow
        ? [
            'Gọi ngay tổng đài 24/7 chính thức của ngân hàng yêu cầu tra soát/khóa giao dịch và ghi nhận tài khoản nghi gian lận.',
            'Chụp màn hình toàn bộ sao kê, số tài khoản nhận, tin nhắn, số điện thoại — không xóa dữ liệu.',
            'Trình báo ngay Công an cấp xã/phường gần nhất (hoặc PC02/PA05 Công an tỉnh). Lưu ý: 113 chỉ ứng cứu khẩn cấp đang diễn ra và tổng đài 156 chỉ khóa SIM rác/lừa đảo, không phong tỏa được tiền đã chuyển.',
          ]
        : [
            'Giữ nguyên hiện trạng chứng cứ, tuyệt đối không xóa lịch sử tin nhắn, sao kê hay hồ sơ liên quan.',
            'Không ký vào biên bản/giấy thỏa thuận chưa đọc kỹ hoặc có nội dung sai sự thật.',
            'Liên hệ luật sư chuyên trách tại Việt Nam trước khi đưa ra cam kết hoặc thỏa thuận riêng.',
          ],
      hotlines: [
        { label: 'Công an khẩn cấp (nguy hiểm đang diễn ra)', number: '113', tel: 'tel:113' },
        { label: 'Phản ánh cuộc gọi/tin nhắn lừa đảo (khóa SIM)', number: '156', tel: 'tel:156', note: 'Miễn phí · không phong tỏa tiền' },
      ],
      forcedEntryIds: isScamNow ? ['8-2', '8-4', '8-5'] : ['8-5', '8-6', '8-39', '8-41', '8-42'],
      promptDirective:
        'TÌNH HUỐNG PHÁP LÝ ĐANG DIỄN RA (BƯỚC 0): Chỉ ngay đến các mục tương ứng trong Phần 8; đọc kỹ thuộc tính scope của từng [ENTRY] (nếu vn_law/vn_law_alert nêu rõ mốc hiệu lực PL Việt Nam; nếu cn_institution/principle_cn_ref giữ nguyên cảnh báo đặc thù Trung Quốc) và nhắc tìm luật sư tại nơi cư trú cho vụ việc cụ thể.',
    };
  }

  return {
    triggered: false,
    category: null,
    title: '',
    summary: '',
    urgentActions: [],
    hotlines: [],
    forcedEntryIds: [],
    promptDirective: '',
  };
}
