import React, { useState, useMemo } from 'react';
import {
  Document,
  Page,
  Text,
  View,
  Image,
  StyleSheet,
  PDFDownloadLink,
  PDFViewer,
  Font,
} from '@react-pdf/renderer';
import { Upload, Download, CheckCircle2 } from 'lucide-react';

Font.register({
  family: 'Roboto',
  fonts: [
    {
      src: 'https://cdnjs.cloudflare.com/ajax/libs/ink/3.1.10/fonts/Roboto/roboto-regular-webfont.ttf',
      fontWeight: 'normal',
    },
    {
      src: 'https://cdnjs.cloudflare.com/ajax/libs/ink/3.1.10/fonts/Roboto/roboto-bold-webfont.ttf',
      fontWeight: 'bold',
    },
    {
      src: 'https://cdnjs.cloudflare.com/ajax/libs/ink/3.1.10/fonts/Roboto/roboto-italic-webfont.ttf',
      fontStyle: 'italic',
    },
    {
      src: 'https://cdnjs.cloudflare.com/ajax/libs/ink/3.1.10/fonts/Roboto/roboto-bolditalic-webfont.ttf',
      fontWeight: 'bold',
      fontStyle: 'italic',
    },
  ],
});

Font.register({
  family: 'UTMBebas',
  fonts: [
    {
      src: '/fonts/UTM Bebas.ttf',
      fontWeight: 'normal',
    },
    {
      src: '/fonts/UTM Bebas.ttf',
      fontWeight: 'bold',
    },
    {
      src: '/fonts/UTM Bebas.ttf',
      fontStyle: 'italic',
    },
    {
      src: '/fonts/UTM Bebas.ttf',
      fontWeight: 'bold',
      fontStyle: 'italic',
    },
  ],
});

interface CertificateData {
  artworkName: string;
  size: string;
  material: string;
  year: string;
  author: string;
  location: string;
  day: string;
  month: string;
  signYear: string;
  imageUrl: string | null;
  layoutType: 'square' | 'landscape';
}

// Style cho trang PDF khổ A4 (giữ nguyên của bạn)
const styles = StyleSheet.create({
  page: {
    position: 'relative',
    width: '100%',
    height: '100%',
    backgroundColor: '#e5e7eb',
    fontFamily: 'Roboto',
    paddingVertical: 24,
    paddingHorizontal: 45,
    alignItems: 'center',
  },
  bgImage: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    // objectFit: 'cover',
    // opacity: 0.35,
  },
  headerLogo: {
    width: 200,
    height: 100,
    objectFit: 'contain',
    marginBottom: 10,
  },
  card: {
    width: '90%',
    backgroundColor: '#ffffff',
    borderWidth: 2,
    borderColor: '#000000',
    paddingTop: 22,
    paddingBottom: 24,
    paddingHorizontal: 32,
    alignItems: 'center',
  },
  titleMain: {
    fontFamily: 'UTMBebas',
    fontSize: 28, // Font Bebas dáng cao hẹp nên tăng lên 28 sẽ to và cân đối hơn cỡ 20 của Roboto
    fontWeight: 'bold',
    color: '#111827',
    textAlign: 'center',
    lineHeight: 1.15,
    letterSpacing: 0.5,
  },
  titleSub: {
    fontSize: 13,
    color: '#374151',
    marginTop: 4,
    marginBottom: 16,
    letterSpacing: 1,
  },
 // Khung viền ảnh vuông
  artworkSquare: {
    width: 185,
    height: 185,
    borderWidth: 2,
    borderColor: '#4d0505',
    marginBottom: 18,
  },
  // Khung viền ảnh chữ nhật ngang
  artworkLandscape: {
    width: 340,
    height: 175,
    borderWidth: 2,
    borderColor: '#4d0505',
    marginBottom: 18,
  },
  artworkWrapper: {
    borderWidth: 2,
    borderColor: '#4d0505',
    marginBottom: 18,
    alignItems: 'center',
    justifyContent: 'center',
  },
  // Ảnh tự giữ tỷ lệ gốc, chỉ giới hạn chiều rộng/cao tối đa để không vỡ trang A4
  artworkImage: {
    maxWidth: 340,
    maxHeight: 195,
    objectFit: 'contain',
  },
  infoBlock: {
    width: '88%',
    marginBottom: 16,
  },
  infoRow: {
    fontSize: 12.5,
    color: '#1f2937',
    marginBottom: 4,
    lineHeight: 1.35,
  },
  certifyBlock: {
    width: '88%',
    marginBottom: 18,
  },
  certifyText: {
    fontSize: 11.5,
    fontWeight: 'bold',
    fontStyle: 'italic',
    color: '#111827',
    lineHeight: 1.4,
    marginBottom: 6,
  },
  signatureBlock: {
    width: '88%',
    alignItems: 'flex-end',
    paddingRight: 15,
  },
  dateText: {
    fontSize: 10.5,
    fontStyle: 'italic',
    color: '#374151',
    marginBottom: 4,
  },
  authorTitle: {
    fontSize: 12,
    fontWeight: 'bold',
    fontStyle: 'italic',
    color: '#111827',
    marginBottom: 34,
    marginRight: 22,
  },
  authorSignName: {
    fontSize: 13,
    fontWeight: 'bold',
    fontStyle: 'italic',
    color: '#111827',
    marginRight: 18,
  },
  footer: {
    marginTop: 12,
    alignItems: 'center',
  },
  footerBrand: {
    fontSize: 13,
    fontWeight: 'bold',
    color: '#4b5563',
    letterSpacing: 0.5,
  },
  footerPhone: {
    fontSize: 13,
    fontWeight: 'bold',
    color: '#4b5563',
    marginTop: 2,
  },
});

// Component tạo file PDF (giữ nguyên của bạn)
const CertificatePDF: React.FC<{ data: CertificateData }> = ({ data }) => (
  <Document>
    <Page size="A4" style={styles.page} wrap={false}>
      {/* Nền hoa văn (đặt file bg-pattern.png trong thư mục public) */}
      <Image src="/bg-pattern.png" style={styles.bgImage} />

      {/* Logo đầu trang (đặt file logo-thang-art.png trong thư mục public) */}
      <Image src="/logo-thang-art.png" style={styles.headerLogo} />

      {/* Khung trắng nội dung chính */}
      <View style={styles.card}>
        <Text style={styles.titleMain}>GIẤY CHỨNG NHẬN</Text>
        <Text style={styles.titleMain}>BẢN QUYỀN TÁC PHẨM NGHỆ THUẬT</Text>
        <Text style={styles.titleSub}>( COPYRIGHT CERTIFICATE ARTWORK )</Text>

       {/* Ảnh tác phẩm tự động ôm sát kích thước gốc */}
        {data.imageUrl && (
          <View style={styles.artworkWrapper}>
            <Image src={data.imageUrl} style={styles.artworkImage} />
          </View>
        )}

        {/* Thông tin chi tiết */}
        <View style={styles.infoBlock}>
          <Text style={styles.infoRow}>
            Tên tác phẩm/ Name: {data.artworkName}
          </Text>
          <Text style={styles.infoRow}>Kích thước/ Size: {data.size}</Text>
          <Text style={styles.infoRow}>
            Chất liệu/ Material: {data.material}
          </Text>
          <Text style={styles.infoRow}>
            Năm sáng tác/ Year of creation: {data.year}
          </Text>
          <Text style={styles.infoRow}>Tác giả/ Author: {data.author}</Text>
        </View>

        {/* Lời cam kết */}
        <View style={styles.certifyBlock}>
          <Text style={styles.certifyText}>
            Tôi xác nhận tác phẩm này do chính tôi vẽ sáng tác, tác phẩm gốc và
            duy nhất.
          </Text>
          <Text style={styles.certifyText}>
            (I certify that this work has been composed by me, the original and
            only).
          </Text>
        </View>

        {/* Ngày tháng & Chữ ký */}
        <View style={styles.signatureBlock}>
          <Text style={styles.dateText}>
            {data.location}, Ngày {data.day || '.....'} tháng{' '}
            {data.month || '.....'} năm {data.signYear}
          </Text>
          <Text style={styles.authorTitle}>Tác giả/ Author</Text>
          <Text style={styles.authorSignName}>{data.author}</Text>
        </View>
      </View>

      {/* Chân trang */}
      <View style={styles.footer}>
        <Text style={styles.footerBrand}>
          THÀNH THẮNG ART - TRANH SƠN DẦU CAO CẤP
        </Text>
        <Text style={styles.footerPhone}>0378992559</Text>
      </View>
    </Page>
  </Document>
);

export default function App() {
  const initialData: CertificateData = {
    artworkName: 'Hương Sen',
    size: '100cmx100cm',
    material: 'Sơn dầu',
    year: '2026',
    author: 'Lê Hữu Thắng',
    location: 'Hà Nội',
    day: '',
    month: '',
    signYear: '2026',
    imageUrl: null,
    layoutType: 'square',
  };

  // formData: dữ liệu đang gõ trên form (gõ mượt, không re-render PDF)
  const [formData, setFormData] = useState<CertificateData>(initialData);
  // appliedData: dữ liệu đã bấm Apply để đẩy lên PDF
  const [appliedData, setAppliedData] = useState<CertificateData>(initialData);

  const hasChanges = JSON.stringify(formData) !== JSON.stringify(appliedData);

  // Xử lý upload ảnh & tự nhận diện khung Vuông / Chữ nhật (cập nhật ngay lên PDF)
  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = () => {
      const result = reader.result as string;
      const img = new window.Image();
      img.onload = () => {
        const isSquare = Math.abs(img.width - img.height) < img.width * 0.15;
        const layoutType = isSquare ? 'square' : 'landscape';
        setFormData((prev) => ({ ...prev, imageUrl: result, layoutType }));
        setAppliedData((prev) => ({ ...prev, imageUrl: result, layoutType }));
      };
      img.src = result;
    };
    reader.readAsDataURL(file);
  };

  // Đổi kiểu khung tranh
  const handleLayoutChange = (layoutType: 'square' | 'landscape') => {
    setFormData((prev) => ({ ...prev, layoutType }));
    setAppliedData((prev) => ({ ...prev, layoutType }));
  };

  // Bấm nút Apply (hoặc nhấn Enter) để cập nhật thông tin form lên PDF
  const handleApply = (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    setAppliedData(formData);
  };

  const pdfDoc = useMemo(
    () => <CertificatePDF data={appliedData} />,
    [appliedData]
  );

  return (
    <div style={{ display: 'flex', minHeight: '100vh', fontFamily: 'sans-serif', background: '#f3f4f6' }}>
      {/* CỘT TRÁI: FORM NHẬP THÔNG TIN */}
      <form
        onSubmit={handleApply}
        style={{ width: '420px', padding: '24px', background: '#fff', borderRight: '1px solid #e5e7eb', overflowY: 'auto' }}
      >
        <h2 style={{ fontSize: '20px', fontWeight: 700, marginBottom: '16px', color: '#111827' }}>
          Tạo Giấy Chứng Nhận Bản Quyền
        </h2>

        {/* Upload ảnh */}
        <div style={{ marginBottom: '16px' }}>
          <label style={{ display: 'block', fontSize: '13px', fontWeight: 600, marginBottom: '6px', color: '#111827' }}>
            Ảnh tác phẩm
          </label>
          <label
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: '8px',
              padding: '14px',
              border: '2px dashed #9ca3af',
              borderRadius: '8px',
              cursor: 'pointer',
              background: '#f9fafb',
              color: '#111827',
            }}
          >
            <Upload size={18} />
            <span style={{ fontSize: '14px' }}>Chọn ảnh tác phẩm từ máy</span>
            <input type="file" accept="image/*" onChange={handleImageUpload} hidden />
          </label>
        </div>

        {/* Chọn kiểu khung thủ công */}
        <div style={{ marginBottom: '14px' }}>
          <label style={{ display: 'block', fontSize: '13px', fontWeight: 600, marginBottom: '6px', color: '#111827' }}>
            Kiểu hiển thị khung tranh
          </label>
          <div style={{ display: 'flex', gap: '8px' }}>
            <button
              type="button"
              onClick={() => handleLayoutChange('square')}
              style={{
                flex: 1,
                padding: '8px',
                borderRadius: '6px',
                border: '1px solid #d1d5db',
                background: formData.layoutType === 'square' ? '#1d4ed8' : '#fff',
                color: formData.layoutType === 'square' ? '#fff' : '#111827',
                cursor: 'pointer',
              }}
            >
              Khung Vuông (1:1)
            </button>
            <button
              type="button"
              onClick={() => handleLayoutChange('landscape')}
              style={{
                flex: 1,
                padding: '8px',
                borderRadius: '6px',
                border: '1px solid #d1d5db',
                background: formData.layoutType === 'landscape' ? '#1d4ed8' : '#fff',
                color: formData.layoutType === 'landscape' ? '#fff' : '#111827',
                cursor: 'pointer',
              }}
            >
              Khung Chữ Nhật
            </button>
          </div>
        </div>

        {/* Các trường nhập liệu */}
        {[
          { label: 'Tên tác phẩm / Name', key: 'artworkName' },
          { label: 'Kích thước / Size', key: 'size' },
          { label: 'Chất liệu / Material', key: 'material' },
          { label: 'Năm sáng tác / Year', key: 'year' },
          { label: 'Tác giả / Author', key: 'author' },
        ].map((field) => (
          <div key={field.key} style={{ marginBottom: '12px' }}>
            <label style={{ display: 'block', fontSize: '13px', fontWeight: 600, marginBottom: '4px', color: '#111827' }}>
              {field.label}
            </label>
            <input
              type="text"
              value={(formData as any)[field.key]}
              onChange={(e) => setFormData({ ...formData, [field.key]: e.target.value })}
              style={{
                width: '100%',
                padding: '8px 10px',
                border: '1px solid #d1d5db',
                borderRadius: '6px',
                fontSize: '14px',
                background: '#fff',
                color: '#111827',
                boxSizing: 'border-box',
              }}
            />
          </div>
        ))}

        {/* Ngày tháng ký */}
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '8px', marginBottom: '16px' }}>
          <div>
            <label style={{ fontSize: '12px', fontWeight: 600, color: '#111827' }}>Ngày</label>
            <input
              type="text"
              placeholder="Trống"
              value={formData.day}
              onChange={(e) => setFormData({ ...formData, day: e.target.value })}
              style={{ width: '100%', padding: '8px', border: '1px solid #d1d5db', borderRadius: '6px', background: '#fff', color: '#111827', boxSizing: 'border-box' }}
            />
          </div>
          <div>
            <label style={{ fontSize: '12px', fontWeight: 600, color: '#111827' }}>Tháng</label>
            <input
              type="text"
              placeholder="Trống"
              value={formData.month}
              onChange={(e) => setFormData({ ...formData, month: e.target.value })}
              style={{ width: '100%', padding: '8px', border: '1px solid #d1d5db', borderRadius: '6px', background: '#fff', color: '#111827', boxSizing: 'border-box' }}
            />
          </div>
          <div>
            <label style={{ fontSize: '12px', fontWeight: 600, color: '#111827' }}>Năm</label>
            <input
              type="text"
              value={formData.signYear}
              onChange={(e) => setFormData({ ...formData, signYear: e.target.value })}
              style={{ width: '100%', padding: '8px', border: '1px solid #d1d5db', borderRadius: '6px', background: '#fff', color: '#111827', boxSizing: 'border-box' }}
            />
          </div>
        </div>

        {/* Nút Apply thông tin lên PDF */}
        <button
          type="submit"
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: '8px',
            width: '100%',
            padding: '11px',
            marginBottom: '10px',
            background: hasChanges ? '#2563eb' : '#4b5563',
            color: '#fff',
            fontWeight: 700,
            fontSize: '14px',
            border: 'none',
            borderRadius: '8px',
            cursor: 'pointer',
          }}
        >
          <CheckCircle2 size={18} />
          {hasChanges ? 'Áp Dụng Thông Tin Lên PDF' : 'Đã Cập Nhật Lên PDF'}
        </button>

        {/* Nút xuất PDF */}
        <PDFDownloadLink
          document={pdfDoc}
          fileName={`Chung-Nhan-${appliedData.artworkName || 'Tac-Pham'}.pdf`}
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: '8px',
            width: '100%',
            padding: '12px',
            background: '#16a34a',
            color: '#fff',
            fontWeight: 700,
            borderRadius: '8px',
            textDecoration: 'none',
            boxSizing: 'border-box',
          }}
        >
          {({ loading }: any) => (
            <>
              <Download size={18} />
              {loading ? 'Đang tạo file PDF...' : 'Tải Xuống File PDF'}
            </>
          )}
        </PDFDownloadLink>
      </form>

      {/* CỘT PHẢI: XEM TRƯỚC BẢN PDF TRỰC TIẾP */}
      <div style={{ flex: 1, height: '100vh' }}>
        <PDFViewer width="100%" height="100%" style={{ border: 'none' }}>
          {pdfDoc}
        </PDFViewer>
      </div>
    </div>
  );
}