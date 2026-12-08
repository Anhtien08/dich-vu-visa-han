export type VisaNeed =
  | 'Du lịch tự túc'
  | 'Công tác'
  | 'Thăm thân'
  | 'Visa 5 năm / 10 năm';

export type VisaTabKey = 'du-lich' | 'cong-tac' | 'tham-than';
export type RegionFilter = 'Tất cả' | 'Miền Bắc' | 'Miền Trung' | 'Miền Nam';

export interface SummaryPriceCard {
  id: string;
  title: string;
  priceFrom: string;
  needValue: VisaNeed;
  tabTarget: VisaTabKey;
  note: string;
}

export interface PricingRow {
  id: string;
  tab: VisaTabKey;
  region: 'Miền Bắc' | 'Miền Trung' | 'Miền Nam';
  visaType: string;
  needValue: VisaNeed;
  requiresAppearance: 'Có' | 'Không';
  processingTime: string;
  price: string;
}

export interface SpeedTier {
  id: string;
  days: string;
  appearance: string;
  highlight?: boolean;
  description: string;
}

export interface ChecklistCategory {
  heading: string;
  subgroups?: Array<{
    role: string;
    bullets: string[];
  }>;
  bullets?: string[];
}

export interface ChecklistTabContent {
  key: VisaTabKey;
  label: string;
  needValue: VisaNeed;
  categories: ChecklistCategory[];
  regionalNote?: string;
}

export interface ReviewCase {
  id: string;
  title: string;
  icon: string;
  description: string;
}

export interface ProcessStep {
  step: number;
  title: string;
  description: string;
}

export interface WhyChooseItem {
  id: string;
  icon: string;
  title: string;
  description: string;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export interface OfficeLocation {
  id: string;
  label: string;
  cityTag: string;
  address: string;
  note: string;
}

export type VisaGrantCategory = 'all' | 'multi-10' | 'multi-3-5' | 'single-3m';

export interface VisaGrantResult {
  id: string;
  src: string;
  title: string;
  category: Exclude<VisaGrantCategory, 'all'>;
  meta: string;
  alt: string;
}

export const HOTLINE_DISPLAY = '0911.909.686';
export const HOTLINE_TEL = 'tel:+84911909686';
export const HOTLINE_SECONDARY_DISPLAY = '0967.686.101';
export const HOTLINE_SECONDARY_TEL = 'tel:+84967686101';
export const ZALO_URL = 'https://zalo.me/0911909686';
export const WEBSITE_URL = 'https://visa5s.com.vn';
export const CONTACT_EMAIL = 'info@visa5s.com.vn';
export const TAX_REGISTRATION_NOTE =
  'Mã số thuế: 0313867506 do Sở Kế hoạch và Đầu tư Thành phố Hồ Chí Minh cấp lần đầu vào ngày 17/06/2016';

export const OFFICE_LOCATIONS: OfficeLocation[] = [
  {
    id: 'hq-hcm',
    label: 'Trụ sở chính',
    cityTag: 'TP. Hồ Chí Minh',
    address: '370 Đường 3/2, P. Hòa Hưng, TP.HCM',
    note: 'Tiếp nhận tư vấn trực tiếp và kiểm tra hồ sơ gốc khu vực miền Nam.',
  },
  {
    id: 'vp-dong-hoa',
    label: 'Văn phòng TP.HCM',
    cityTag: 'TP. Hồ Chí Minh',
    address: '16 Trần Đại Nghĩa, P. Đông Hòa, TPHCM',
    note: 'Hỗ trợ tiếp nhận hồ sơ, giao nhận giấy tờ và tư vấn 1-1.',
  },
  {
    id: 'vp-hanoi',
    label: 'VP Hà Nội',
    cityTag: 'Hà Nội',
    address: '59 Vương Thừa Vũ, Q. Thanh Xuân, Hà Nội',
    note: 'Tiếp nhận tư vấn và hỗ trợ nộp hồ sơ khu vực miền Bắc.',
  },
];

export const KVAC_NOTICE = {
  summary: 'Visa5S là đại lý chính thức được LSQ Hàn Quốc ủy thác.',
  linkLabel: 'Xem danh sách công bố',
  linkUrl:
    'https://www.visaforkorea-hc.com/upload/25.09.03%20DANH%20S%C3%81CH%20C%C3%94NG%20TY%20DU%20L%E1%BB%8ACH_2.pdf',
  legalMeta:
    'ASIA BLUE SKY INVESTMENT CONSULTANCY COMPANY LIMITED · MST 0313867506 · Mục số 5 trong tệp đính kèm · Thông báo KVAC áp dụng từ 21/09/2026',
};

export const HERO_IMAGE = {
  src: '/assets/aistudio/image_9514ad18.png',
  alt: 'Đội ngũ chuyên viên tư vấn hồ sơ visa tại trụ sở Visa5S 370 Đường 3/2',
  captionTitle: 'Đội ngũ chuyên viên nhà Visa5S',
  captionAddress: 'Trụ sở: 370 Đường 3/2, P. Hòa Hưng, TP.HCM',
};

export const NAV_ITEMS = [
  { href: '#gia', label: 'Bảng giá' },
  { href: '#thoi-gian', label: 'Thời gian' },
  { href: '#ket-qua-visa', label: 'Kết quả' },
  { href: '#ho-so', label: 'Hồ sơ' },
  { href: '#quy-trinh', label: 'Quy trình' },
  { href: '#van-phong', label: 'Văn phòng' },
];

export const HERO_TRUST_POINTS = [
  'Đại lý chính thức được LSQ Hàn Quốc ủy thác',
  'Chỉ từ 6 ngày làm việc, không cần trình diện',
  'Minh bạch chi phí, không phát sinh',
];

export const SUMMARY_PRICE_CARDS: SummaryPriceCard[] = [
  {
    id: 'sum-tourism',
    title: 'Visa Single (3 tháng 1 lần)',
    priceFrom: '2.500.000đ',
    needValue: 'Du lịch tự túc',
    tabTarget: 'du-lich',
    note: 'Hỗ trợ trọn gói du lịch tự túc theo khu vực nộp hồ sơ',
  },
  {
    id: 'sum-multiple',
    title: 'Visa Multi (5 năm, 10 năm)',
    priceFrom: '5.000.000đ',
    needValue: 'Visa 5 năm / 10 năm',
    tabTarget: 'du-lich',
    note: 'Nhập cảnh nhiều lần theo hộ khẩu, nghề nghiệp hoặc lịch sử đi lại',
  },
  {
    id: 'sum-business',
    title: 'Visa công tác (Single)',
    priceFrom: '2.500.000đ',
    needValue: 'Công tác',
    tabTarget: 'cong-tac',
    note: 'Rà soát thư mời và hồ sơ doanh nghiệp hai phía',
  },
  {
    id: 'sum-family',
    title: 'Visa thăm thân',
    priceFrom: '2.500.000đ',
    needValue: 'Thăm thân',
    tabTarget: 'tham-than',
    note: 'Hỗ trợ hồ sơ bảo lãnh và chứng minh quan hệ nhân thân',
  },
];

export const PRICING_ROWS: PricingRow[] = [
  // Du lịch
  {
    id: 'dl-mb-1',
    tab: 'du-lich',
    region: 'Miền Bắc',
    visaType: 'Single (3 tháng 1 lần)',
    needValue: 'Du lịch tự túc',
    requiresAppearance: 'Có',
    processingTime: '16 ngày làm việc',
    price: '2.500.000đ',
  },
  {
    id: 'dl-mb-2',
    tab: 'du-lich',
    region: 'Miền Bắc',
    visaType: 'Single (3 tháng 1 lần)',
    needValue: 'Du lịch tự túc',
    requiresAppearance: 'Không',
    processingTime: '9 ngày làm việc',
    price: '2.500.000đ',
  },
  {
    id: 'dl-mb-3',
    tab: 'du-lich',
    region: 'Miền Bắc',
    visaType: 'Single (3 tháng 1 lần)',
    needValue: 'Du lịch tự túc',
    requiresAppearance: 'Không',
    processingTime: '6 ngày làm việc',
    price: '3.200.000đ',
  },
  {
    id: 'dl-mb-4',
    tab: 'du-lich',
    region: 'Miền Bắc',
    visaType: 'Multi (5 năm, 10 năm nhiều lần)',
    needValue: 'Visa 5 năm / 10 năm',
    requiresAppearance: 'Có',
    processingTime: '15 ngày làm việc',
    price: '5.000.000đ',
  },
  {
    id: 'dl-mb-5',
    tab: 'du-lich',
    region: 'Miền Bắc',
    visaType: 'Multi (5 năm, 10 năm nhiều lần)',
    needValue: 'Visa 5 năm / 10 năm',
    requiresAppearance: 'Không',
    processingTime: '9 ngày làm việc',
    price: '5.000.000đ',
  },
  {
    id: 'dl-mb-6',
    tab: 'du-lich',
    region: 'Miền Bắc',
    visaType: 'Multi (5 năm, 10 năm nhiều lần)',
    needValue: 'Visa 5 năm / 10 năm',
    requiresAppearance: 'Không',
    processingTime: '6 ngày làm việc',
    price: '6.800.000đ',
  },
  {
    id: 'dl-mt-1',
    tab: 'du-lich',
    region: 'Miền Trung',
    visaType: 'Single (3 tháng 1 lần)',
    needValue: 'Du lịch tự túc',
    requiresAppearance: 'Không',
    processingTime: '10 ngày làm việc',
    price: '2.900.000đ',
  },
  {
    id: 'dl-mt-2',
    tab: 'du-lich',
    region: 'Miền Trung',
    visaType: 'Single (3 tháng 1 lần)',
    needValue: 'Du lịch tự túc',
    requiresAppearance: 'Không',
    processingTime: '5 ngày làm việc',
    price: '4.200.000đ',
  },
  {
    id: 'dl-mt-3',
    tab: 'du-lich',
    region: 'Miền Trung',
    visaType: 'Multi (5 năm, 10 năm nhiều lần)',
    needValue: 'Visa 5 năm / 10 năm',
    requiresAppearance: 'Không',
    processingTime: '10 ngày làm việc',
    price: '6.900.000đ',
  },
  {
    id: 'dl-mt-4',
    tab: 'du-lich',
    region: 'Miền Trung',
    visaType: 'Multi (5 năm, 10 năm nhiều lần)',
    needValue: 'Visa 5 năm / 10 năm',
    requiresAppearance: 'Không',
    processingTime: '5 ngày làm việc',
    price: '8.300.000đ',
  },
  {
    id: 'dl-mn-1',
    tab: 'du-lich',
    region: 'Miền Nam',
    visaType: 'Single (3 tháng 1 lần)',
    needValue: 'Du lịch tự túc',
    requiresAppearance: 'Có',
    processingTime: '16 ngày làm việc',
    price: '2.500.000đ',
  },
  {
    id: 'dl-mn-2',
    tab: 'du-lich',
    region: 'Miền Nam',
    visaType: 'Single (3 tháng 1 lần)',
    needValue: 'Du lịch tự túc',
    requiresAppearance: 'Không',
    processingTime: '9 ngày làm việc',
    price: '2.500.000đ',
  },
  {
    id: 'dl-mn-3',
    tab: 'du-lich',
    region: 'Miền Nam',
    visaType: 'Single (3 tháng 1 lần)',
    needValue: 'Du lịch tự túc',
    requiresAppearance: 'Không',
    processingTime: '6 ngày làm việc',
    price: '3.200.000đ',
  },
  {
    id: 'dl-mn-4',
    tab: 'du-lich',
    region: 'Miền Nam',
    visaType: 'Multi (5 năm nhiều lần)',
    needValue: 'Visa 5 năm / 10 năm',
    requiresAppearance: 'Có',
    processingTime: '16 ngày làm việc',
    price: '5.000.000đ',
  },
  {
    id: 'dl-mn-5',
    tab: 'du-lich',
    region: 'Miền Nam',
    visaType: 'Multi (5 năm nhiều lần)',
    needValue: 'Visa 5 năm / 10 năm',
    requiresAppearance: 'Không',
    processingTime: '9 ngày làm việc',
    price: '5.800.000đ',
  },
  {
    id: 'dl-mn-6',
    tab: 'du-lich',
    region: 'Miền Nam',
    visaType: 'Multi (5 năm nhiều lần)',
    needValue: 'Visa 5 năm / 10 năm',
    requiresAppearance: 'Không',
    processingTime: '6 ngày làm việc',
    price: '7.200.000đ',
  },
  {
    id: 'dl-mn-7',
    tab: 'du-lich',
    region: 'Miền Nam',
    visaType: 'Multi (10 năm nhiều lần)',
    needValue: 'Visa 5 năm / 10 năm',
    requiresAppearance: 'Có',
    processingTime: '16 ngày làm việc',
    price: '5.000.000đ',
  },
  {
    id: 'dl-mn-8',
    tab: 'du-lich',
    region: 'Miền Nam',
    visaType: 'Multi (10 năm nhiều lần)',
    needValue: 'Visa 5 năm / 10 năm',
    requiresAppearance: 'Không',
    processingTime: '9 ngày làm việc',
    price: '5.800.000đ',
  },
  {
    id: 'dl-mn-9',
    tab: 'du-lich',
    region: 'Miền Nam',
    visaType: 'Multi (10 năm nhiều lần)',
    needValue: 'Visa 5 năm / 10 năm',
    requiresAppearance: 'Không',
    processingTime: '6 ngày làm việc',
    price: '7.500.000đ',
  },

  // Công tác
  {
    id: 'ct-mb-1',
    tab: 'cong-tac',
    region: 'Miền Bắc',
    visaType: 'Single (3 tháng 1 lần)',
    needValue: 'Công tác',
    requiresAppearance: 'Có',
    processingTime: '10 ngày làm việc',
    price: '2.500.000đ',
  },
  {
    id: 'ct-mb-2',
    tab: 'cong-tac',
    region: 'Miền Bắc',
    visaType: 'Single (3 tháng 1 lần)',
    needValue: 'Công tác',
    requiresAppearance: 'Không',
    processingTime: '10 ngày làm việc',
    price: '2.500.000đ',
  },
  {
    id: 'ct-mn-1',
    tab: 'cong-tac',
    region: 'Miền Nam',
    visaType: 'Single (3 tháng 1 lần)',
    needValue: 'Công tác',
    requiresAppearance: 'Không',
    processingTime: '14 ngày làm việc',
    price: '2.950.000đ',
  },

  // Thăm thân
  {
    id: 'tt-mb-1',
    tab: 'tham-than',
    region: 'Miền Bắc',
    visaType: 'Single (nhập cảnh 1 lần, lưu trú dưới 90 ngày)',
    needValue: 'Thăm thân',
    requiresAppearance: 'Có',
    processingTime: '10 – 20 ngày làm việc',
    price: '2.500.000đ',
  },
  {
    id: 'tt-mb-2',
    tab: 'tham-than',
    region: 'Miền Bắc',
    visaType: 'Single (nhập cảnh 1 lần, lưu trú dưới 90 ngày)',
    needValue: 'Thăm thân',
    requiresAppearance: 'Không',
    processingTime: '10 – 20 ngày làm việc',
    price: '3.900.000đ',
  },
  {
    id: 'tt-mb-3',
    tab: 'tham-than',
    region: 'Miền Bắc',
    visaType: 'Single (nhập cảnh 1 lần, lưu trú trên 90 ngày)',
    needValue: 'Thăm thân',
    requiresAppearance: 'Có',
    processingTime: '21 ngày làm việc',
    price: '2.500.000đ',
  },
  {
    id: 'tt-mb-4',
    tab: 'tham-than',
    region: 'Miền Bắc',
    visaType: 'Single (nhập cảnh 1 lần, lưu trú trên 90 ngày)',
    needValue: 'Thăm thân',
    requiresAppearance: 'Không',
    processingTime: '21 ngày làm việc',
    price: '3.900.000đ',
  },
  {
    id: 'tt-mn-1',
    tab: 'tham-than',
    region: 'Miền Nam',
    visaType: 'Single (nhập cảnh 1 lần, lưu trú 90 ngày)',
    needValue: 'Thăm thân',
    requiresAppearance: 'Có',
    processingTime: '18 ngày làm việc',
    price: '2.800.000đ',
  },
  {
    id: 'tt-mn-2',
    tab: 'tham-than',
    region: 'Miền Nam',
    visaType: 'Multi (nhập cảnh nhiều lần, lưu trú 90 ngày/lần)',
    needValue: 'Thăm thân',
    requiresAppearance: 'Có',
    processingTime: '18 ngày làm việc',
    price: '5.000.000đ',
  },
];

export const SPEED_TIERS: SpeedTier[] = [
  {
    id: 'speed-6',
    days: '6 ngày làm việc',
    appearance: 'Không cần lên trung tâm',
    highlight: true,
    description: 'Phù hợp khi lịch bay cận ngày, cần tối ưu thời gian xử lý.',
  },
  {
    id: 'speed-9',
    days: '9 ngày làm việc',
    appearance: 'Không cần lên trung tâm',
    description: 'Cân bằng giữa chi phí hợp lý và không mất thời gian đi nộp trực tiếp.',
  },
  {
    id: 'speed-16',
    days: '16 ngày làm việc',
    appearance: 'Cần lên trung tâm',
    description: 'Gói tiêu chuẩn dành cho khách chủ động được thời gian trình diện.',
  },
];

export const VISA5S_HANDLES = [
  'Rà hồ sơ, chỉ ra giấy tờ cần bổ sung',
  'Điền đơn, soạn lịch trình, đặt phòng',
  'Soạn thư giải trình khi hồ sơ cần làm rõ',
  'Nộp hồ sơ, theo dõi, nhận và gửi visa',
];

export const CLIENT_PREPARES = [
  'Hộ chiếu còn hạn trên 6 tháng, hộ chiếu cũ, CCCD, ảnh',
  'Giấy tờ công việc theo nghề',
  'Sao kê, bảng lương hoặc giấy tờ tài chính',
  'Ngày đi, mục đích chuyến đi, người đi cùng',
];

export const CHECKLIST_TABS: ChecklistTabContent[] = [
  {
    key: 'du-lich',
    label: 'Du lịch',
    needValue: 'Du lịch tự túc',
    categories: [
      {
        heading: 'Hồ sơ nhân thân',
        bullets: [
          'Hộ chiếu (còn hạn 6 tháng trở lên, còn trang trống) + hộ chiếu cũ (nếu có).',
          'Ảnh mềm cỡ 3,5 × 4,5 cm (nền trắng, chụp mới).',
          'Căn cước công dân; xác nhận cư trú CT08 nếu có hộ khẩu từ Quảng Ngãi trở ra.',
          'Đăng ký kết hôn nếu đi cùng vợ/chồng; giấy khai sinh của con nếu đi cùng con chưa có CCCD.',
          'Thông tin vợ/chồng: giấy đăng ký kết hôn hoặc phán quyết ly hôn (nếu có).',
        ],
      },
      {
        heading: 'Hồ sơ công việc',
        subgroups: [
          {
            role: 'Nhân viên',
            bullets: [
              'Nộp tại Hà Nội: Hợp đồng lao động / Quyết định tuyển dụng hoặc bổ nhiệm, bảng lương 3 tháng gần nhất.',
              'Nộp tại TP.HCM: Giấy xác nhận nhân viên, sao kê tài khoản ngân hàng nhận lương 6 tháng gần nhất.',
            ],
          },
          {
            role: 'Chủ doanh nghiệp',
            bullets: [
              'Đăng ký kinh doanh, giấy xác nhận nộp thuế 3 tháng gần nhất (Hà Nội) hoặc 1 năm (TP.HCM), xác nhận số dư tài khoản công ty.',
            ],
          },
          {
            role: 'Học sinh / Sinh viên',
            bullets: [
              'Thẻ học sinh/sinh viên, giấy xác nhận đang học tại trường cấp trong vòng 3 tháng gần nhất.',
            ],
          },
          {
            role: 'Người đã nghỉ hưu',
            bullets: ['Sổ hưu trí hoặc quyết định nghỉ hưu.'],
          },
        ],
      },
      {
        heading: 'Hồ sơ chứng minh thu nhập',
        bullets: [
          'Xác nhận số dư tài khoản sổ tiết kiệm (nếu có).',
          'Giấy tờ sở hữu nhà đất, ô tô (nếu có).',
        ],
      },
    ],
    regionalNote:
      'Hà Nội yêu cầu người lao động cung cấp bảng lương và sao kê 3 tháng gần nhất. TP.HCM yêu cầu nhân viên công ty cung cấp xác nhận nhân viên, sao kê nhận lương 6 tháng và ảnh quá trình BHXH trên VssID. Sổ tiết kiệm không còn là giấy tờ bắt buộc.',
  },
  {
    key: 'cong-tac',
    label: 'Công tác',
    needValue: 'Công tác',
    categories: [
      {
        heading: 'Hồ sơ nhân thân',
        bullets: [
          'Hộ chiếu bản chính còn hạn từ 6 tháng trở lên + hộ chiếu cũ (nếu có).',
          'Ảnh mềm cỡ 3,5 × 4,5 cm.',
          'Căn cước công dân; CT08 nếu có hộ khẩu từ Quảng Ngãi trở ra.',
          'Giấy đăng ký kết hôn hoặc phán quyết ly hôn (nếu có).',
        ],
      },
      {
        heading: 'Hồ sơ công việc',
        subgroups: [
          {
            role: 'Nhân viên',
            bullets: [
              'Hợp đồng lao động hoặc Quyết định tuyển dụng/bổ nhiệm; Quyết định cử đi công tác.',
              'Đăng ký kinh doanh công ty chủ quản, giấy xác nhận nộp thuế 3 tháng gần nhất, tài liệu chứng minh mục đích thương mại.',
            ],
          },
          {
            role: 'Chủ doanh nghiệp',
            bullets: [
              'Đăng ký kinh doanh, giấy xác nhận nộp thuế 3 tháng gần nhất, thông tin ngành nghề và tài liệu mục đích thương mại.',
            ],
          },
        ],
      },
      {
        heading: 'Hồ sơ chứng minh thu nhập',
        bullets: [
          'Sao kê tài khoản ngân hàng 3 tháng gần nhất.',
          'Xác nhận số dư sổ tiết kiệm, giấy đăng ký xe ô tô, hợp đồng nhà đất/thuê nhà (nếu có).',
        ],
      },
      {
        heading: 'Giấy tờ chuyến đi (từ phía công ty Hàn Quốc)',
        bullets: [
          'Thư mời, thư bảo lãnh và giấy chứng nhận mẫu dấu cá nhân.',
          'Bản sao đăng ký thành lập của tổ chức hoặc chứng nhận mã số, giấy xác nhận nộp thuế.',
          'Lịch trình công tác chi tiết.',
        ],
      },
    ],
  },
  {
    key: 'tham-than',
    label: 'Thăm thân',
    needValue: 'Thăm thân',
    categories: [
      {
        heading: 'Hồ sơ nhân thân',
        bullets: [
          'Hộ chiếu còn hạn 6 tháng trở lên + hộ chiếu cũ (nếu có), ảnh mềm cỡ 3,5 × 4,5 cm.',
          'Căn cước công dân; CT08 nếu có hộ khẩu từ Quảng Ngãi trở ra.',
          'Giấy đăng ký kết hôn, giấy khai sinh của con (để chứng minh quan hệ nhân thân).',
        ],
      },
      {
        heading: 'Hồ sơ công việc & thu nhập',
        bullets: [
          'Nhân viên: Hợp đồng lao động / Quyết định bổ nhiệm, bảng lương 3 tháng gần nhất.',
          'Chủ doanh nghiệp: Đăng ký kinh doanh; Học sinh/sinh viên: Thẻ sinh viên + đơn xin nghỉ phép; Nghỉ hưu: Sổ hưu trí.',
          'Xác nhận số dư sổ tiết kiệm, giấy tờ nhà đất, ô tô, hạn mức thẻ tín dụng hoặc hợp đồng cho thuê nhà (nếu có).',
        ],
      },
      {
        heading: 'Giấy tờ từ người mời tại Hàn Quốc',
        bullets: [
          'Thư mời và giấy bảo lãnh có đóng dấu cá nhân hoặc ký tên.',
          'Bản sao hộ chiếu người mời và bản sao 2 mặt thẻ cư trú người nước ngoài (nếu có).',
          'Nếu người mời là sinh viên/người đi làm: giấy xác nhận đang học + bảng điểm hoặc giấy xác nhận nghề nghiệp, hợp đồng lao động.',
          'Giấy xác nhận chỗ ở / hợp đồng thuê nhà tại Hàn Quốc.',
        ],
      },
    ],
  },
];

export const PROCESS_STEPS: ProcessStep[] = [
  {
    step: 1,
    title: 'Liên hệ tư vấn',
    description:
      'Gọi hotline hoặc điền form đăng ký tư vấn, cho biết loại visa, nơi cư trú và tháng dự kiến đi (chưa cần gửi giấy tờ ngay).',
  },
  {
    step: 2,
    title: 'Rà soát hồ sơ',
    description:
      'Chuyên viên kiểm tra thông tin công việc, tài chính, lịch sử đi lại và chỉ rõ các mục cần chuẩn bị hoặc bổ sung.',
  },
  {
    step: 3,
    title: 'Thống nhất gói và giá',
    description:
      'Bạn nắm rõ chi phí trọn gói và mốc thời gian dự kiến trước khi đăng ký thực hiện.',
  },
  {
    step: 4,
    title: 'Nộp hồ sơ và nhận kết quả',
    description:
      'Visa5S thay bạn nộp hồ sơ, cập nhật tiến độ xét duyệt và gửi visa tận tay khi có kết quả.',
  },
];

export const REVIEW_CASES: ReviewCase[] = [
  {
    id: 'freelance',
    title: 'Làm tự do, thu nhập không đều',
    icon: 'work_history',
    description:
      'Hỗ trợ rà soát sao kê, giấy tờ nghề nghiệp, hợp đồng hoặc dự án đã thực hiện để làm rõ nguồn thu và tính liên tục.',
  },
  {
    id: 'retired',
    title: 'Đã nghỉ hưu',
    icon: 'elderly',
    description:
      'Hướng dẫn sắp xếp hồ sơ hưu trí, lương hưu và tài chính tích lũy rõ ràng, mạch lạc.',
  },
  {
    id: 'blank-passport',
    title: 'Hộ chiếu chưa đi nước nào',
    icon: 'menu_book',
    description:
      'Tư vấn cách xây dựng lịch trình chuyến đi hợp lý và chuẩn bị hồ sơ chứng minh ràng buộc tại Việt Nam.',
  },
  {
    id: 'refused-before',
    title: 'Từng bị từ chối visa Hàn Quốc',
    icon: 'rule',
    description:
      'Đánh giá nguyên nhân lần trước và định hướng giải pháp, giấy tờ bổ sung trước khi cân nhắc nộp lại.',
  },
];

export const WHY_CHOOSE_ITEMS: WhyChooseItem[] = [
  {
    id: 'why-type',
    icon: 'fact_check',
    title: 'Tư vấn đúng loại visa và điểm cần làm rõ ngay từ đầu',
    description:
      'Áp dụng cho visa du lịch 1 lần, 5 năm, 10 năm, thăm thân hoặc công tác.',
  },
  {
    id: 'why-finance',
    icon: 'account_balance_wallet',
    title: 'Hướng dẫn chứng minh tài chính theo từng nghề',
    description:
      'Phù hợp cho nhân viên, chủ doanh nghiệp, hộ kinh doanh, người làm tự do và người đã nghỉ hưu.',
  },
  {
    id: 'why-letter',
    icon: 'description',
    title: 'Hỗ trợ soạn thư giải trình sát thực tế',
    description: 'Dựa trên đúng thông tin và hồ sơ bạn cung cấp.',
  },
  {
    id: 'why-follow',
    icon: 'support_agent',
    title: 'Một chuyên viên đồng hành xuyên suốt',
    description:
      'Chuyên viên phụ trách hồ sơ cập nhật tiến độ cho bạn trong suốt quá trình xét duyệt.',
  },
];

export const FAQ_ITEMS: FaqItem[] = [
  {
    id: 'faq-office',
    question: 'Có cần đến văn phòng không?',
    answer:
      'Không bắt buộc. Bạn có thể trao đổi, kiểm tra giấy tờ và xử lý hồ sơ từ xa qua hotline hoặc biểu mẫu tư vấn; Visa5S sẽ hướng dẫn chi tiết từng bước.',
  },
  {
    id: 'faq-fee',
    question: 'Giá trọn gói gồm những khoản nào?',
    answer:
      'Đã gồm lệ phí lãnh sự, phí trung tâm tiếp nhận thị thực Hàn Quốc (KVAC), dịch thuật giấy tờ, phí dịch vụ Visa5S và thuế GTGT 8% (chưa bao gồm phí xử lý hồ sơ khẩn nếu có).',
  },
  {
    id: 'faq-speed',
    question: 'Xét 6 ngày có chắc có kết quả sau 6 ngày không?',
    answer:
      'Thời gian xét duyệt tính theo ngày làm việc kể từ sau khi nộp vào trung tâm visa và phụ thuộc vào lịch xử lý của cơ quan tiếp nhận/xét duyệt.',
  },
  {
    id: 'faq-refused',
    question: 'Hồ sơ từng bị từ chối có làm lại được không?',
    answer:
      'Có. Visa5S sẽ phân tích hồ sơ cũ để tìm ra nguyên nhân trượt, cùng bạn rà soát và bổ sung giấy tờ làm rõ các điểm còn hạn chế trước khi nộp lại.',
  },
  {
    id: 'faq-province',
    question: 'Ở tỉnh khác có làm được không?',
    answer:
      'Được. Visa5S hỗ trợ tiếp nhận và hướng dẫn gửi hồ sơ từ xa cho khách hàng tại tất cả các tỉnh/thành trên toàn quốc theo đúng khu vực tiếp nhận (Miền Bắc, Miền Trung, Miền Nam).',
  },
  {
    id: 'faq-first-contact',
    question: 'Gửi yêu cầu tư vấn lần đầu cần thông tin gì?',
    answer:
      'Bạn chỉ cần để lại họ tên, số điện thoại, nhu cầu visa và khu vực cư trú; chưa cần gửi hộ chiếu, căn cước hay sao kê ngân hàng ở bước liên hệ ban đầu.',
  },
];

export const VISA_GRANT_RESULTS: VisaGrantResult[] = [
  {
    id: 'result-10y-1',
    src: '/assets/aistudio/visa_han_10nam_1_e7a15240.jpg',
    title: 'Visa Hàn Quốc 10 năm (C-3-9 Multiple)',
    category: 'multi-10',
    meta: 'Nhiều lần · ĐSQ Hà Nội · 29/10/2026',
    alt: 'Thông báo cấp visa Hàn Quốc 10 năm C-3-9 Multiple tại Đại sứ quán Hàn Quốc - khách hàng Visa5S',
  },
  {
    id: 'result-5y-1',
    src: '/assets/aistudio/h_n_3_f7be2ab8.jpg',
    title: 'Visa Hàn Quốc 5 năm (C-3-91 Multiple)',
    category: 'multi-3-5',
    meta: 'Nhiều lần · LSQ TP.HCM · 25/11/2026',
    alt: 'Thông báo cấp visa Hàn Quốc 5 năm C-3-91 Multiple tại Tổng Lãnh sự quán TP.HCM - khách hàng Visa5S',
  },
  {
    id: 'result-3m-1',
    src: '/assets/aistudio/han1_b194ee19.jpg',
    title: 'Visa Hàn Quốc 3 tháng (C-3-9 Single)',
    category: 'single-3m',
    meta: '1 lần · LSQ TP.HCM · 30/11/2026',
    alt: 'Thông báo cấp visa Hàn Quốc 3 tháng C-3-9 Single tại Tổng Lãnh sự quán TP.HCM - khách hàng Visa5S',
  },
  {
    id: 'result-5y-2',
    src: '/assets/aistudio/han5nam_5_e9aa5a30.jpg',
    title: 'Visa Hàn Quốc 5 năm (C-3-9 Multiple)',
    category: 'multi-3-5',
    meta: 'Nhiều lần · LSQ TP.HCM · 06/11/2026',
    alt: 'Thông báo cấp visa Hàn Quốc 5 năm C-3-9 Multiple cấp ngày 06/11/2026 - khách hàng Visa5S',
  },
  {
    id: 'result-10y-2',
    src: '/assets/aistudio/visahan_10_n_m_2_5af20ce8.jpg',
    title: 'Visa Hàn Quốc 10 năm (C-3-9 Multiple)',
    category: 'multi-10',
    meta: 'Nhiều lần · ĐSQ Hà Nội · 29/10/2026',
    alt: 'Thông báo cấp visa Hàn Quốc 10 năm C-3-9 Multiple tại Đại sứ quán Hàn Quốc cấp ngày 29/10/2026 - khách hàng Visa5S',
  },
  {
    id: 'result-5y-3',
    src: '/assets/aistudio/han5nam_3_90fc30fb.jpg',
    title: 'Visa Hàn Quốc 5 năm (C-3-9 Multiple)',
    category: 'multi-3-5',
    meta: 'Nhiều lần · LSQ TP.HCM · 11/11/2026',
    alt: 'Thông báo cấp visa Hàn Quốc 5 năm C-3-9 Multiple cấp ngày 11/11/2026 - khách hàng Visa5S',
  },
  {
    id: 'result-3y-1',
    src: '/assets/aistudio/h_n_2_c125771d.jpg',
    title: 'Visa Hàn Quốc 3 năm (C-3-9 Multiple)',
    category: 'multi-3-5',
    meta: 'Nhiều lần · ĐSQ Hà Nội · 30/11/2026',
    alt: 'Thông báo cấp visa Hàn Quốc 3 năm C-3-9 Multiple tại Đại sứ quán Hàn Quốc - khách hàng Visa5S',
  },
  {
    id: 'result-3m-2',
    src: '/assets/aistudio/han_3thang_0a67308f.jpg',
    title: 'Visa Hàn Quốc 3 tháng (C-3-9 Single)',
    category: 'single-3m',
    meta: '1 lần · LSQ TP.HCM · 02/12/2026',
    alt: 'Thông báo cấp visa Hàn Quốc 3 tháng C-3-9 Single cấp ngày 02/12/2026 - khách hàng Visa5S',
  },
  {
    id: 'result-5y-4',
    src: '/assets/aistudio/han5nam_4_26a4d8f9.jpg',
    title: 'Visa Hàn Quốc 5 năm (C-3-9 Multiple)',
    category: 'multi-3-5',
    meta: 'Nhiều lần · LSQ TP.HCM · 10/11/2026',
    alt: 'Thông báo cấp visa Hàn Quốc 5 năm C-3-9 Multiple cấp ngày 10/11/2026 - khách hàng Visa5S',
  },
  {
    id: 'result-5y-5',
    src: '/assets/aistudio/h_n5nam1_f58fd6bb.jpg',
    title: 'Visa Hàn Quốc 5 năm (C-3-9 Multiple)',
    category: 'multi-3-5',
    meta: 'Nhiều lần · LSQ TP.HCM · 18/11/2026',
    alt: 'Thông báo cấp visa Hàn Quốc 5 năm C-3-9 Multiple cấp ngày 18/11/2026 - khách hàng Visa5S',
  },
  {
    id: 'result-3m-3',
    src: '/assets/aistudio/visahan3_thang1_4b132f61.jpg',
    title: 'Visa Hàn Quốc 3 tháng (C-3-9 Single)',
    category: 'single-3m',
    meta: '1 lần · LSQ TP.HCM · 29/10/2026',
    alt: 'Thông báo cấp visa Hàn Quốc 3 tháng C-3-9 Single cấp ngày 29/10/2026 - khách hàng Visa5S',
  },
  {
    id: 'result-5y-6',
    src: '/assets/aistudio/han5nam2_14d848ed.jpg',
    title: 'Visa Hàn Quốc 5 năm (C-3-9 Multiple)',
    category: 'multi-3-5',
    meta: 'Nhiều lần · LSQ TP.HCM · 12/11/2026',
    alt: 'Thông báo cấp visa Hàn Quốc 5 năm C-3-9 Multiple cấp ngày 12/11/2026 - khách hàng Visa5S',
  },
  {
    id: 'result-3m-4',
    src: '/assets/aistudio/h_n_3_thang_c504668f.jpg',
    title: 'Visa Hàn Quốc 3 tháng (C-3-9 Single)',
    category: 'single-3m',
    meta: '1 lần · LSQ TP.HCM · 02/12/2026',
    alt: 'Thông báo cấp visa Hàn Quốc 3 tháng C-3-9 Single cấp ngày 02/12/2026 - khách hàng Visa5S',
  },
];

export function pushGtmEvent(
  eventName: string,
  payload?: Record<string, unknown>,
): void {
  if (typeof window === 'undefined') return;
  const win = window as unknown as {
    dataLayer?: Array<Record<string, unknown>>;
  };
  win.dataLayer = win.dataLayer || [];
  win.dataLayer.push({ event: eventName, ...(payload || {}) });
}
