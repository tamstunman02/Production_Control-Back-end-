<script setup>
import { ref, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import DataTable from 'datatables.net-dt'
import 'datatables.net-dt/css/dataTables.dataTables.css'
import { Modal } from 'bootstrap'

const router = useRouter()
const pageTitle = ref('Material Master')
const tableData = ref([])
const isLoading = ref(false)
const errorMessage = ref('')
let dataTableInstance = null

/* ===== BACK ===== */
const handleBackToMenu = () => {
    router.push('/menu')
}

const clean = (val) => {
    if (val === null || val === undefined) return '-'
    const s = String(val).trim()
    return s === '' ? '-' : s
}

const formatStatus = (val) => {
    return clean(val) === '1' ? 'Active' : 'Inactive'
}



/* ===== ADD MODAL ===== */
let addModalInstance = null

const handleAddMaterialMaster = () => {
    if (!addModalInstance) {
        const modalEl = document.getElementById('addMaterialMasterModal')
        addModalInstance = new Modal(modalEl, { backdrop: 'static' })
    }
    addModalInstance.show()
}

const closeAddModal = () => {
    addModalInstance?.hide()
}

/* ===== FETCH DATA ===== */
const fetchMaterialMasterData = async () => {
    isLoading.value = true
    errorMessage.value = ''

    try {
        const apiBaseUrl = import.meta.env.VITE_API_BASE_URL
        const response = await fetch(`${apiBaseUrl}/api/materialmaster`, {
            credentials: 'include'
        })

        if (!response.ok) {
            errorMessage.value = 'เกิดข้อผิดพลาดในการโหลดข้อมูล'
            return
        }

        const result = await response.json()

        // 👇 รองรับหลายรูปแบบ response
        const rawData =
            Array.isArray(result) ? result :
                Array.isArray(result.data) ? result.data :
                    Array.isArray(result.rows) ? result.rows :
                        []

        tableData.value = rawData.map(row => ({
            CDMTRL: clean(row.CDMTRL),
            NMMTRL: clean(row.NMMTRL),
            KBMTRC: clean(row.KBMTRC),
            CDLBSZ: clean(row.CDLBSZ),
            KBCSCT: clean(row.KBCSCT),
            KBTKLT: clean(row.KBTKLT)
        }))


        setTimeout(() => {
            if (dataTableInstance) dataTableInstance.destroy()

            const table = document.getElementById('materialMasterTable')
            if (table) {
                dataTableInstance = new DataTable(table, {
                    language: {
                        lengthMenu: 'แสดง _MENU_ รายการต่อหน้า',
                        zeroRecords: 'ไม่พบข้อมูล',
                        info: 'แสดง _START_ ถึง _END_ จากทั้งหมด _TOTAL_ รายการ',
                        infoEmpty: 'ไม่มีข้อมูล',
                        infoFiltered: '(จากทั้งหมด _MAX_ รายการ)',
                        search: 'ค้นหา:',
                        paginate: {
                            first: 'หน้าแรก',
                            last: 'หน้าสุดท้าย',
                            next: 'ถัดไป',
                            previous: 'ก่อนหน้า'
                        }
                    }
                })
            }
        }, 100)

    } catch (err) {
        errorMessage.value = 'ไม่สามารถติดต่อเซิร์ฟเวอร์ได้'
    } finally {
        isLoading.value = false
    }
}


/* ===== MOUNT ===== */
onMounted(() => {
    const isLogin = localStorage.getItem('isLogin') === 'true'
    if (!isLogin) {
        router.replace('/')
        return
    }

    fetchMaterialMasterData()
})
</script>


<template>
    <div class="processMaster-container">
        <div class="processMaster-box">

            <div class="top-actions">
                <button class="back-button" @click="handleBackToMenu">← ย้อนกลับ</button>

                <button class="add-button" @click="handleAddMaterialMaster">
                    ＋ เพิ่ม Material Master
                </button>
            </div>

            <h1>{{ pageTitle }}</h1>
            <p class="subtitle">หน้านี้สำหรับจัดการข้อมูล Material Master</p>

            <div v-if="errorMessage" class="error-message">
                {{ errorMessage }}
            </div>

            <div v-if="isLoading" class="loading-message">
                กำลังโหลดข้อมูล...
            </div>

            <div v-else-if="tableData.length === 0" class="no-data-message">
                ไม่พบข้อมูล
            </div>

            <div class="table-wrapper">
                <table v-if="!isLoading && tableData.length > 0" id="materialMasterTable" class="data-table">
                    <thead>
                        <tr>
                            <th>Material Code</th>
                            <th>Material Name</th>
                            <th>Control MTR DIV</th>
                            <th>Label Size Code</th>
                            <th>Cost CTL DIV</th>
                            <th>Material T/O Lot Control</th>
                        </tr>
                    </thead>
                    <tbody>
                        <tr v-for="item in tableData" :key="item.CDMTRL">
                            <td>{{ item.CDMTRL }}</td>
                            <td>{{ item.NMMTRL }}</td>
                            <td>{{ item.KBMTRC }}</td>
                            <td>{{ item.CDLBSZ }}</td>
                            <td>{{ item.KBCSCT }}</td>
                            <td>{{ item.KBTKLT }}</td>
                        </tr>
                    </tbody>
                </table>
            </div>

        </div>
    </div>

    <!-- ADD MATERIAL MASTER MODAL -->
    <div class="modal fade" id="addMaterialMasterModal" tabindex="-1">
        <div class="modal-dialog modal-lg modal-dialog-centered">
            <div class="modal-content">

                <div class="modal-header bg-danger text-white">
                    <h5 class="modal-title">เพิ่ม Material Master</h5>
                    <button class="btn-close btn-close-white" @click="closeAddModal"></button>
                </div>

                <div class="modal-body">
                    <div class="row g-3">

                        <div class="col-md-4">
                            <label class="form-label">Material Code</label>
                            <input class="form-control" />
                        </div>

                        <div class="col-md-8">
                            <label class="form-label">Material Name</label>
                            <input class="form-control" />
                        </div>

                        <div class="col-md-6">
                            <label class="form-label">Unit</label>
                            <input class="form-control" />
                        </div>

                        <div class="col-md-6">
                            <label class="form-label">Status</label>
                            <select class="form-select">
                                <option value="">เลือก</option>
                                <option value="A">Active</option>
                                <option value="I">Inactive</option>
                            </select>
                        </div>

                    </div>
                </div>

                <div class="modal-footer">
                    <button class="btn btn-secondary" @click="closeAddModal">
                        ยกเลิก
                    </button>
                    <button class="btn btn-danger">
                        บันทึก
                    </button>
                </div>

            </div>
        </div>
    </div>
</template>


<style scoped>
/* ===== TOP ACTIONS ===== */
.top-actions {
    display: flex;
    justify-content: space-between;
    align-items: center;
    gap: 0.5rem;
    margin-bottom: 1rem;
}

/* ===== ADD BUTTON ===== */
.add-button {
    padding: 0.5rem 1rem;
    font-size: clamp(0.75rem, 2vw, 0.9rem);
    border-radius: 6px;
    border: none;
    background: linear-gradient(135deg, #a63a43, #7b1e24);
    color: #fff;
    cursor: pointer;
    font-weight: 600;
    transition: transform 0.2s ease, box-shadow 0.2s ease;
}

.add-button:hover {
    transform: translateY(-2px);
    box-shadow: 0 5px 15px rgba(166, 58, 67, 0.4);
}

/* ===== BACK BUTTON ===== */
.back-button {
    padding: 0.5rem 1rem;
    border-radius: 6px;
    border: 2px solid #667eea;
    background: #fff;
    color: #667eea;
    cursor: pointer;
}

.back-button:hover {
    background: #667eea;
    color: #fff;
}

/* ===== FULL SCREEN CONTAINER ===== */
.processMaster-container {
    width: 100vw;
    height: 100vh;
    min-height: 100svh;
    display: flex;
    justify-content: center;
    align-items: stretch;
    padding: clamp(0.5rem, 2vw, 1.5rem);
    background: linear-gradient(135deg, #ea6666 0%, #764ba2 100%);
    overflow: hidden;
}

/* ===== MAIN BOX ===== */
.processMaster-box {
    background: #fff;
    width: 100%;
    max-width: 1200px;
    height: 100%;
    padding: clamp(1rem, 3vw, 2rem);
    border-radius: 12px;
    box-shadow: 0 10px 25px rgba(0, 0, 0, 0.2);
    display: flex;
    flex-direction: column;
}

/* ===== HEADER ===== */
h1 {
    text-align: center;
    margin-bottom: 0.5rem;
    color: #333;
}

.subtitle {
    text-align: center;
    color: #666;
    margin-bottom: 1rem;
}

/* ===== MESSAGE ===== */
.error-message {
    background: #fee;
    color: #c00;
    padding: 0.75rem;
    border-left: 4px solid #c00;
    border-radius: 6px;
    margin-bottom: 0.75rem;
}

.loading-message,
.no-data-message {
    text-align: center;
    padding: 1.5rem;
    color: #666;
}

/* ===== TABLE AREA ===== */
.table-wrapper {
    flex: 1;
    overflow: auto;
}

/* ===== TABLE ===== */
.data-table {
    width: 100%;
    min-width: 700px;
    border-collapse: collapse;
}

.data-table thead {
    background: #f5f5f5;
    position: sticky;
    top: 0;
}

.data-table th,
.data-table td {
    padding: 0.6rem;
    border-bottom: 1px solid #eee;
    white-space: nowrap;
}

.data-table tbody tr:hover {
    background: #f9f9f9;
}

/* ===== DATATABLES FIX ===== */
.dataTables_wrapper {
    height: 100%;
    display: flex;
    flex-direction: column;
}
</style>
