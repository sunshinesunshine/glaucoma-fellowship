/**
 * สคริปต์สร้าง Google Form "ทำเนียบ RK Glaucoma Family — รพ.เมตตาประชารักษ์ (วัดไร่ขิง)"
 * และผูกเข้ากับ Google Sheet อัตโนมัติ
 *
 * วิธีรัน (ใช้เวลา 30 วินาที):
 * 1. เปิด Google Sheet: https://docs.google.com/spreadsheets/d/13gAgFrO97B_xhLkRd0GNXjTa4Yy59OjxyFaKdI33iH4/edit
 * 2. ไปที่เมนู Extensions (ส่วนขยาย) > Apps Script
 * 3. วางโค้ดนี้ลงไป กด Save (💾) แล้วกดปุ่ม Run (เรียกใช้)
 * 4. คัดลอกลิงก์ Google Form ที่แสดงในช่อง Execution Log (หรือในแท็บ Form_Links ของ Sheet) ไปส่งในกลุ่ม LINE ได้เลย
 */

function createRKGlaucomaForm() {
  const ss = SpreadsheetApp.openById('13gAgFrO97B_xhLkRd0GNXjTa4Yy59OjxyFaKdI33iH4');
  const form = FormApp.create('ทำเนียบ RK Glaucoma Family — รพ.เมตตาประชารักษ์ (วัดไร่ขิง)');

  form.setDescription(
    'แบบฟอร์มรวบรวมข้อมูลทำเนียบ Fellow ต้อหิน โรงพยาบาลเมตตาประชารักษ์ (วัดไร่ขิง)\n' +
    'สำหรับครอบครัว RK Glaucoma Family (ใช้เวลากรอกไม่เกิน 1 นาที)'
  );
  form.setConfirmationMessage('ขอบคุณครับ/ค่ะ บันทึกข้อมูลเข้าสู่ทำเนียบ RK Glaucoma Family เรียบร้อยแล้ว');
  form.setAllowResponseEdits(true);

  // 1. ชื่อ-นามสกุล
  form.addTextItem()
    .setTitle('ชื่อ-นามสกุล (พร้อมคำนำหน้า นพ. / พญ.)')
    .setRequired(true);

  // 2. ชื่อเล่น
  form.addTextItem()
    .setTitle('ชื่อเล่น')
    .setRequired(true);

  // 3. ปี พ.ศ. การฝึกอบรม
  const years = [];
  for (let y = 2570; y >= 2545; y--) {
    years.push(String(y));
  }
  form.addListItem()
    .setTitle('ปี พ.ศ. การฝึกอบรม')
    .setHelpText('เช่น 2567, 2568, 2569')
    .setChoiceValues(years)
    .setRequired(true);

  // 4. โรงพยาบาลที่ปฏิบัติงานปัจจุบัน
  form.addTextItem()
    .setTitle('โรงพยาบาลที่ปฏิบัติงานปัจจุบัน')
    .setRequired(true);

  // 5. จังหวัด
  const provinces = [
    'กระบี่','กรุงเทพมหานคร','กาญจนบุรี','กาฬสินธุ์','กำแพงเพชร','ขอนแก่น','จันทบุรี','ฉะเชิงเทรา',
    'ชลบุรี','ชัยนาท','ชัยภูมิ','ชุมพร','เชียงราย','เชียงใหม่','ตรัง','ตราด','ตาก','นครนายก',
    'นครปฐม','นครพนม','นครราชสีมา','นครศรีธรรมราช','นครสวรรค์','นนทบุรี','นราธิวาส','น่าน',
    'บึงกาฬ','บุรีรัมย์','ปทุมธานี','ประจวบคีรีขันธ์','ปราจีนบุรี','ปัตตานี','พระนครศรีอยุธยา',
    'พะเยา','พังงา','พัทลุง','พิจิตร','พิษณุโลก','เพชรบุรี','เพชรบูรณ์','แพร่','ภูเก็ต',
    'มหาสารคาม','มุกดาหาร','แม่ฮ่องสอน','ยโสธร','ยะลา','ร้อยเอ็ด','ระนอง','ระยอง','ราชบุรี',
    'ลพบุรี','ลำปาง','ลำพูน','เลย','ศรีสะเกษ','สกลนคร','สงขลา','สตูล','สมุทรปราการ',
    'สมุทรสงคราม','สมุทรสาคร','สระแก้ว','สระบุรี','สิงห์บุรี','สุโขทัย','สุพรรณบุรี','สุราษฎร์ธานี',
    'สุรินทร์','หนองคาย','หนองบัวลำภู','อ่างทอง','อำนาจเจริญ','อุดรธานี','อุตรดิตถ์','อุทัยธานี','อุบลราชธานี'
  ];
  form.addListItem()
    .setTitle('จังหวัด')
    .setChoiceValues(provinces)
    .setRequired(true);

  // 6. LINE ID
  form.addTextItem()
    .setTitle('LINE ID')
    .setRequired(false);

  // 7. เบอร์โทรศัพท์
  form.addTextItem()
    .setTitle('เบอร์โทรศัพท์')
    .setRequired(false);

  // ผูกผลลัพธ์เข้ากับ Google Sheet นี้โดยตรง
  form.setDestination(FormApp.DestinationType.SPREADSHEET, ss.getId());

  // บันทึกลิงก์ฟอร์มลงในแท็บ Form_Links ของ Google Sheet
  let linkSheet = ss.getSheetByName('Form_Links');
  if (!linkSheet) linkSheet = ss.insertSheet('Form_Links');
  linkSheet.getRange('A1:B3').setValues([
    ['รายการ', 'ลิงก์ URL'],
    ['ลิงก์ส่งให้กรอกในกลุ่ม LINE (Published URL)', form.getPublishedUrl()],
    ['ลิงก์สำหรับแก้ไขฟอร์ม / เพิ่มปุ่มอัปโหลดรูป (Edit URL)', form.getEditUrl()]
  ]);
  linkSheet.autoResizeColumns(1, 2);

  Logger.log('✅ สร้าง Google Form สำเร็จ!');
  Logger.log('ลิงก์ส่งในกลุ่ม LINE: ' + form.getPublishedUrl());
  Logger.log('ลิงก์แก้ไขฟอร์ม: ' + form.getEditUrl());
}
