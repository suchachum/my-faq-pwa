// ==========================================
// 1. ส่วนของ DATABASE (จำลองมาจากไฟล์ Excel)
// ==========================================
// คุณต้องนำข้อมูลจาก CSV มาใส่ในโครงสร้างนี้
// นี่คือข้อมูลตัวอย่าง คุณต้องแทนที่ด้วยข้อมูลจริงของคุณ
const db = {
    categories: [
    {
        "DATE": null,
        "QUESTIONS": "Products",
        "SUB-Questions 1": "สินค้าที่กระแสหรือเป็นที่นิยมใน SNS / Viral products  (Trendy,Hacked,Adapted)",
        "SUB-Questions 2": "ต้องการขอบัตรชั่วคราว / ต้องการออกบัตรชั่วคราว , Temporary card",
        "SUB-Questions 3": "กระจก /Mirror",
        "SUB-Questions 4": "การใช้งาน,สาธิตการใช้งาน /instructions,Demonstartions"
    },
    {
        "DATE": null,
        "QUESTIONS": "สอบถามเส้นทาง / Navigations",
        "SUB-Questions 1": "สินค้าทั่วไป / Regular Products",
        "SUB-Questions 2": "ต้องการใช้งานใช้การบอกเบอร์ได้ไหม / Can I use my membership buy telling my phone no?",
        "SUB-Questions 3": "กรอบรูป /Frame",
        "SUB-Questions 4": "ขอคำแนะนำการเลือกสินค้า /Product advice."
    },
    {
        "DATE": null,
        "QUESTIONS": "คำสั่งซื้อ /Order",
        "SUB-Questions 1": "สอบถามหาสินค้าแผนกอื่น /Other HFB products.",
        "SUB-Questions 2": "ต้องการสมัคร / Want to regiter",
        "SUB-Questions 3": "ต้นไม้จริง /Live Plants",
        "SUB-Questions 4": "สอบถามรุ่น,สี,ราคา,ขนาด /informations."
    },
    {
        "DATE": null,
        "QUESTIONS": "อะไหล่,น็อต,ตะขอแขวน /Necessary part, Screw, Hook",
        "SUB-Questions 1": "ลิฟท์ / Elevator",
        "SUB-Questions 2": "ไม่ต้องการ / Do not want.",
        "SUB-Questions 3": "นาฬิกา /Alam Clock , Clock",
        "SUB-Questions 4": "สินค้าอยู่ตรงไหน /Where is the product."
    },
    {
        "DATE": null,
        "QUESTIONS": "IKEA Family / สมาชิกกิเกียแฟมิลี่",
        "SUB-Questions 1": "บันไดเลื่อน / Escalator",
        "SUB-Questions 2": null,
        "SUB-Questions 3": "เชิงเทียน /Candle Holder",
        "SUB-Questions 4": "การใช้งาน /Feature and benefits"
    },
    {
        "DATE": null,
        "QUESTIONS": null,
        "SUB-Questions 1": "ออกใบคำสั่งซื้อ / Creat an order",
        "SUB-Questions 2": null,
        "SUB-Questions 3": "เทียน /Candle",
        "SUB-Questions 4": "สอบถามวิธีการติดตั้ง /Installation guide"
    },
    {
        "DATE": null,
        "QUESTIONS": null,
        "SUB-Questions 1": "เพิ่มรายการสินค้าใน Oder / Add more article to Order",
        "SUB-Questions 2": null,
        "SUB-Questions 3": "เทียน LED /LED candle",
        "SUB-Questions 4": "ทางออก,ลานจอดรถ /Exit,Carpark"
    },
    {
        "DATE": null,
        "QUESTIONS": null,
        "SUB-Questions 1": "การซื้อสินค้าออนไลน์และบริการ / Online Shoping conditional",
        "SUB-Questions 2": null,
        "SUB-Questions 3": "เทียนหอม /Scented Candle",
        "SUB-Questions 4": "ร้านอาหารอิเกียชั้น 3 /IKEA Resturant 3rd floor."
    },
    {
        "DATE": null,
        "QUESTIONS": null,
        "SUB-Questions 1": "มีขายหรือไม่ / Buy able ?",
        "SUB-Questions 2": null,
        "SUB-Questions 3": "แจกัน /Vase",
        "SUB-Questions 4": "ลูกค้าถามทางไปชั้น 3 /3rd Navigations."
    },
    {
        "DATE": null,
        "QUESTIONS": null,
        "SUB-Questions 1": "มีอยู๋แล้ว / Already have one.",
        "SUB-Questions 2": null,
        "SUB-Questions 3": "ดอกไม้ปนะดิษฐ์ /Artificial Flower",
        "SUB-Questions 4": "สอบถามจุดชำระเงิน,สอบถามจุดชำระเงินใกล้ที่สุด /Cashier,Nearest cashier."
    },
    {
        "DATE": null,
        "QUESTIONS": null,
        "SUB-Questions 1": "ยังไม่มี / No member",
        "SUB-Questions 2": null,
        "SUB-Questions 3": "ช่อดอกไม้ปนะดิษฐ์ /Artificial bouquet",
        "SUB-Questions 4": "สอบถามตำแหน่งลิฟต์ /Where is the elevator?"
    },
    {
        "DATE": null,
        "QUESTIONS": null,
        "SUB-Questions 1": null,
        "SUB-Questions 2": null,
        "SUB-Questions 3": "ไม้ปนะดิษฐ์ /Artificial garland",
        "SUB-Questions 4": "สอบถามทางไปแผนกอื่น /How to go to other HFB?"
    },
    {
        "DATE": null,
        "QUESTIONS": null,
        "SUB-Questions 1": null,
        "SUB-Questions 2": null,
        "SUB-Questions 3": "หรีดประดับ /Artificial wreath",
        "SUB-Questions 4": "สอบถามทางไฟ Self-serve /Self-serve navigation."
    },
    {
        "DATE": null,
        "QUESTIONS": null,
        "SUB-Questions 1": null,
        "SUB-Questions 2": null,
        "SUB-Questions 3": "ต้นไม้ประดิษฐ์ /Artifial Plant potted",
        "SUB-Questions 4": "ต้องการขึ้นไปดูสินค้า SHOWROOM ชั้น 3 /How to go to the showroom?"
    },
    {
        "DATE": null,
        "QUESTIONS": null,
        "SUB-Questions 1": null,
        "SUB-Questions 2": null,
        "SUB-Questions 3": "กระถาง /Plant pot",
        "SUB-Questions 4": "สอบถามทางออกชั้น 2 /2ND Floor Central exit"
    },
    {
        "DATE": null,
        "QUESTIONS": null,
        "SUB-Questions 1": null,
        "SUB-Questions 2": null,
        "SUB-Questions 3": "ของตกแต่ง /Decoratives",
        "SUB-Questions 4": null
    },
    {
        "DATE": null,
        "QUESTIONS": null,
        "SUB-Questions 1": null,
        "SUB-Questions 2": null,
        "SUB-Questions 3": "ชั้นวางต้นไม้แบบตั้ง /Plant stand",
        "SUB-Questions 4": null
    },
    {
        "DATE": null,
        "QUESTIONS": null,
        "SUB-Questions 1": null,
        "SUB-Questions 2": null,
        "SUB-Questions 3": "ชั้นวางต้นไม้แบบปขวน /Plant Hanger",
        "SUB-Questions 4": null
    },
    {
        "DATE": null,
        "QUESTIONS": null,
        "SUB-Questions 1": null,
        "SUB-Questions 2": null,
        "SUB-Questions 3": "ตะเกียง /Lantern",
        "SUB-Questions 4": null
    },
    {
        "DATE": null,
        "QUESTIONS": null,
        "SUB-Questions 1": null,
        "SUB-Questions 2": null,
        "SUB-Questions 3": "ภาพ /Picture ",
        "SUB-Questions 4": null
    },
    {
        "DATE": null,
        "QUESTIONS": null,
        "SUB-Questions 1": null,
        "SUB-Questions 2": null,
        "SUB-Questions 3": "ชั้นวางกรอบรูป /Frame shelf",
        "SUB-Questions 4": null
    },
    {
        "DATE": null,
        "QUESTIONS": null,
        "SUB-Questions 1": null,
        "SUB-Questions 2": null,
        "SUB-Questions 3": "ถาด /Tray",
        "SUB-Questions 4": null
    },
    {
        "DATE": null,
        "QUESTIONS": null,
        "SUB-Questions 1": null,
        "SUB-Questions 2": null,
        "SUB-Questions 3": "ดอกไม้แห้งหอม /Poppuri",
        "SUB-Questions 4": null
    },
    {
        "DATE": null,
        "QUESTIONS": null,
        "SUB-Questions 1": null,
        "SUB-Questions 2": null,
        "SUB-Questions 3": "อุปกรณ์ดูแลต้นไม้ /Plant cares",
        "SUB-Questions 4": null
    },
    {
        "DATE": null,
        "QUESTIONS": null,
        "SUB-Questions 1": null,
        "SUB-Questions 2": null,
        "SUB-Questions 3": "ที่แขวนกรอบรูป /AFTA",
        "SUB-Questions 4": null
    },
    {
        "DATE": null,
        "QUESTIONS": null,
        "SUB-Questions 1": null,
        "SUB-Questions 2": null,
        "SUB-Questions 3": "ภาพโปสเตอร์ /Poster",
        "SUB-Questions 4": null
    }
]
        // ... ใส่ข้อมูลต่อให้ครบ ...
    }
};

// ==========================================
// 2. ส่วนควบคุม UI และ LOGIC
// ==========================================

const categorySelect = document.getElementById('categorySelect');
const subCategorySelect = document.getElementById('subCategorySelect');
const questionSelect = document.getElementById('questionSelect');
const userNote = document.getElementById('userNote');
const submitBtn = document.getElementById('submitBtn');
const exportBtn = document.getElementById('exportBtn');
const networkStatus = document.getElementById('networkStatus');
const logCountSpan = document.getElementById('logCount');

// ชื่อ key สำหรับเก็บข้อมูลใน browser
const STORAGE_KEY = 'faq_app_logs_v1';

// --- ฟังก์ชันเริ่มต้น (Initialize) ---
function initApp() {
    updateNetworkStatus();
    window.addEventListener('online', updateNetworkStatus);
    window.addEventListener('offline', updateNetworkStatus);
    
    populateCategories();
    updateLogCount();

    // Event Listeners สำหรับ Dropdowns แบบ Cascading
    categorySelect.addEventListener('change', handleCategoryChange);
    subCategorySelect.addEventListener('change', handleSubCategoryChange);
    submitBtn.addEventListener('click', saveLogLocally);
    exportBtn.addEventListener('click', exportLogsToCSV);
}

function updateNetworkStatus() {
    if (navigator.onLine) {
        networkStatus.textContent = "ออนไลน์ (Online)";
        networkStatus.style.color = "green";
    } else {
        networkStatus.textContent = "ออฟไลน์ (Offline) - ใช้งานได้";
        networkStatus.style.color = "red";
    }
}

// --- ฟังก์ชันจัดการ Dropdown ---
function populateCategories() {
    db.categories.forEach(cat => {
        let option = new Option(cat.name, cat.id);
        categorySelect.add(option);
    });
}

function handleCategoryChange() {
    const selectedCatId = categorySelect.value;
    
    // Reset sub & question dropdowns
    subCategorySelect.innerHTML = '<option value="">-- กรุณาเลือก --</option>';
    questionSelect.innerHTML = '<option value="">-- กรุณาเลือกหมวดหมู่ย่อยก่อน --</option>';
    questionSelect.disabled = true;

    if (selectedCatId && db.subCategories[selectedCatId]) {
        subCategorySelect.disabled = false;
        db.subCategories[selectedCatId].forEach(sub => {
            let option = new Option(sub.name, sub.id);
            subCategorySelect.add(option);
        });
    } else {
        subCategorySelect.disabled = true;
    }
}

function handleSubCategoryChange() {
    const selectedSubId = subCategorySelect.value;
    
    // Reset question dropdown
    questionSelect.innerHTML = '<option value="">-- กรุณาเลือก --</option>';

    if (selectedSubId && db.questions[selectedSubId]) {
        questionSelect.disabled = false;
        db.questions[selectedSubId].forEach(q => {
            let option = new Option(q.text, q.id);
            questionSelect.add(option);
        });
    } else {
         questionSelect.disabled = true;
    }
}

// ==========================================
// 3. ส่วนจัดการ LOGS (บันทึกและ Export)
// ==========================================

function getLocalLogs() {
    const logs = localStorage.getItem(STORAGE_KEY);
    return logs ? JSON.parse(logs) : [];
}

function updateLogCount() {
    const logs = getLocalLogs();
    logCountSpan.textContent = logs.length;
}

// ฟังก์ชันบันทึกลงเครื่อง (ทำงานได้ทั้ง online/offline)
function saveLogLocally() {
    if(categorySelect.value === "" || subCategorySelect.value === "" || questionSelect.value === ""){
        alert("กรุณาเลือกข้อมูลให้ครบถ้วน");
        return;
    }

    const newLog = {
        timestamp: new Date().toLocaleString('th-TH'), // เวลาปัจจุบัน
        categoryId: categorySelect.value,
        subCategoryId: subCategorySelect.value,
        questionId: questionSelect.value,
        note: userNote.value
    };

    const currentLogs = getLocalLogs();
    currentLogs.push(newLog);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(currentLogs));

    alert("บันทึกข้อมูลลงเครื่องเรียบร้อยแล้ว!");
    
    // Reset form
    categorySelect.value = "";
    handleCategoryChange(); // trigger reset อื่นๆ
    userNote.value = "";
    updateLogCount();
}

// ฟังก์ชันแปลง Logs เป็น CSV และดาวน์โหลด
function exportLogsToCSV() {
    const logs = getLocalLogs();
    if (logs.length === 0) {
        alert("ไม่มีข้อมูล Logs ให้ Export");
        return;
    }

    // สร้าง Header ของ CSV
    let csvContent = "\uFEFF"; // BOM for UTF-8 (ภาษาไทย)
    csvContent += "Timestamp,CategoryID,SubCategoryID,QuestionID,Note\n";

    // วนลูปข้อมูลมาใส่แต่ละบรรทัด
    logs.forEach(log => {
        // ป้องกันกรณีมีเครื่องหมายจุลภาคในข้อความ note ให้ใส่ " ครอบไว้
        const noteEscaped = `"${log.note.replace(/"/g, '""')}"`; 
        csvContent += `${log.timestamp},${log.categoryId},${log.subCategoryId},${log.questionId},${noteEscaped}\n`;
    });

    // สร้าง Blob และ Link สำหรับดาวน์โหลด
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.setAttribute("href", url);
    link.setAttribute("download", "faq_logs_export.csv");
    document.body.appendChild(link); // Required for FF
    link.click();
    document.body.removeChild(link);

    // Optional: ลบ Logs หลัง Export (แล้วแต่ความต้องการ)
    // if(confirm("Export เสร็จสิ้น ต้องการลบ Logs ออกจากเครื่องนี้เลยหรือไม่?")) {
    //      localStorage.removeItem(STORAGE_KEY);
    //      updateLogCount();
    // }
}

// เริ่มการทำงานเมื่อโหลดหน้าเว็บ
document.addEventListener('DOMContentLoaded', initApp);