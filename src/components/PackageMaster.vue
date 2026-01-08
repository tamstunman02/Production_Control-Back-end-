<script setup>
import { ref, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import DataTable from 'datatables.net-dt'
import 'datatables.net-dt/css/dataTables.dataTables.css'

const router = useRouter()
const pageTitle = ref('Processmaster')
const tableData = ref([])
const isLoading = ref(false)
const errorMessage = ref('')
let dataTableInstance = null

const handleBackToMenu = () => {
    router.push('/menu')
}

import { Modal } from 'bootstrap'

let addModalInstance = null

const handleAddProcessMaster = () => {
    if (!addModalInstance) {
        const modalEl = document.getElementById('addProcessMasterModal')
        addModalInstance = new Modal(modalEl, { backdrop: 'static' })
    }
    addModalInstance.show()
}

const closeAddModal = () => {
    addModalInstance?.hide()
}


const fetchProcessMasterData = async () => {
    isLoading.value = true
    errorMessage.value = ''

    try {
        const apiBaseUrl = import.meta.env.VITE_API_BASE_URL
        const response = await fetch(`${apiBaseUrl}/api/packagemaster`)

        if (!response.ok) {
            errorMessage.value = 'เกิดข้อผิดพลาดในการโหลดข้อมูล'
            return
        }

        const result = await response.json()
        tableData.value = result.data || []

        setTimeout(() => {
            if (dataTableInstance) dataTableInstance.destroy()
            const table = document.getElementById('processMasterTable')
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
    } catch (error) {
        errorMessage.value = 'ไม่สามารถติดต่อเซิร์ฟเวอร์ได้'
    } finally {
        isLoading.value = false
    }
}

onMounted(() => {
    const isLogin = localStorage.getItem('isLogin') === 'true'

    if (!isLogin) {
        router.replace('/')
        return
    }

    fetchProcessMasterData()
})
</script>



<template>
    <div class="processMaster-container">
        <div class="processMaster-box">
            <div class="top-actions">
                <button class="back-button" @click="handleBackToMenu">← ย้อนกลับ</button>

                <button class="add-button" @click="handleAddProcessMaster">
                    ＋ เพิ่ม Process Master
                </button>
            </div>

            <h1>{{ pageTitle }}</h1>
            <p class="subtitle">หน้านี้สำหรับจัดการข้อมูล Process Master</p>

            <div v-if="errorMessage" class="error-message">
                {{ errorMessage }}
            </div>

            <div v-if="isLoading" class="loading-message">
                กำลังโหลดข้อมูล...
            </div>

            <div v-else-if="tableData.length === 0 && !isLoading" class="no-data-message">
                ไม่พบข้อมูล
            </div>
            <div class="table-wrapper">
                <table v-if="!isLoading && tableData.length > 0" id="processMasterTable" class="data-table">
                    <thead>
                        <tr>
                            <th>Package Code</th>
                            <th>Package</th>
                            <th>Package Group Code</th>
                            <th>Package Group Name</th>
                            <th>Frame Unit Qty</th>
                            <th>Frame Weight</th>
                            <th>Frame Weight W/J</th>
                            <th>Batch Qty</th>
                        </tr>
                    </thead>
                    <tbody>
                        <tr v-for="item in tableData" :key="item.CDPAKG">
                            <td>{{ item.CDPAKG }}</td>
                            <td>{{ item.NMPAKG }}</td>
                            <td>{{ item.CDPGRP }}</td>
                            <td>{{ item.NMPKGG }}</td>
                            <td>{{ item.QTFRAM }}</td>
                            <td>{{ item.VLFRMW }}</td>
                            <td>{{ item.VLWTJW }}</td>
                            <td>{{ item.QTCNTN }}</td>
                        </tr>
                    </tbody>
                </table>
            </div>
        </div>
    </div>


    <!-- ADD PROCESS MASTER MODAL -->
    <div class="modal fade" id="addProcessMasterModal" tabindex="-1" aria-hidden="true">
        <div class="modal-dialog modal-lg modal-dialog-centered">
            <div class="modal-content">

                <div class="modal-header bg-danger text-white">
                    <h5 class="modal-title">เพิ่ม Process Master</h5>
                    <button type="button" class="btn-close btn-close-white" @click="closeAddModal"></button>
                </div>

                <div class="modal-body">
                    <div class="row g-3">

                        <div class="col-md-4">
                            <label class="form-label">Process Code</label>
                            <input class="form-control" />
                        </div>

                        <div class="col-md-8">
                            <label class="form-label">Process Name</label>
                            <input class="form-control" />
                        </div>

                        <div class="col-md-6">
                            <label class="form-label">Short Name</label>
                            <input class="form-control" />
                        </div>

                        <div class="col-md-6">
                            <label class="form-label">X-MARK Flag</label>
                            <select class="form-select">
                                <option value="">เลือก</option>
                                <option value="Y">Y</option>
                                <option value="N">N</option>
                            </select>
                        </div>

                        <div class="col-md-6">
                            <label class="form-label">OEM Process Name</label>
                            <input class="form-control" />
                        </div>

                        <div class="col-md-6">
                            <label class="form-label">Proc 1ST, 2ND DIV</label>
                            <input class="form-control" />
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
.top-actions {
    display: flex;
    justify-content: space-between;
    align-items: center;
    gap: 0.5rem;
    margin-bottom: 1rem;
}

/* ปุ่มเพิ่ม */
.add-button {
    padding: 0.5rem 1rem;
    font-size: clamp(0.75rem, 2vw, 0.9rem);
    border-radius: 6px;
    border: none;
    background: linear-gradient(135deg, #a63a43, #7b1e24);
    /* เลือดหมู */
    color: #fff;
    cursor: pointer;
    font-weight: 600;
    transition: transform 0.2s ease, box-shadow 0.2s ease;
}

.add-button:hover {
    transform: translateY(-2px);
    box-shadow: 0 5px 15px rgba(166, 58, 67, 0.4);
}

.add-button:active {
    transform: translateY(0);
}

/* มือถือ */
@media (max-width: 480px) {
    .top-actions {
        flex-direction: column;
        align-items: stretch;
    }
}

.modal-header {
    background: linear-gradient(135deg, #ea6666 0%, #764ba2 100%);
    font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
    overflow: hidden;
}

/* ===== FULL SCREEN CONTAINER ===== */
.processMaster-container {
    width: 100vw;
    height: 100vh;
    min-height: 100svh;
    display: flex;
    justify-content: center;
    align-items: stretch;
    /* 👈 ให้กล่องยืด */
    padding: clamp(0.5rem, 2vw, 1.5rem);
    background: linear-gradient(135deg, #ea6666 0%, #764ba2 100%);
    font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
    overflow: hidden;
}

/* ===== MAIN BOX ===== */
.processMaster-box {
    background: #fff;
    width: 100%;
    max-width: 1200px;
    height: 100%;
    /* 👈 เต็มจอ */
    padding: clamp(1rem, 3vw, 2rem);
    border-radius: 12px;
    box-shadow: 0 10px 25px rgba(0, 0, 0, 0.2);

    display: flex;
    /* 👇 สำคัญ */
    flex-direction: column;
}

/* ===== HEADER ===== */
h1 {
    text-align: center;
    font-size: clamp(1.2rem, 3vw, 2rem);
    margin-bottom: 0.5rem;
    color: #333;
}

.subtitle {
    text-align: center;
    font-size: clamp(0.75rem, 2vw, 0.95rem);
    color: #666;
    margin-bottom: 1rem;
}

/* ===== MESSAGE ===== */
.error-message {
    background: #fee;
    color: #c00;
    padding: 0.75rem 1rem;
    border-left: 4px solid #c00;
    border-radius: 6px;
    font-size: clamp(0.75rem, 2vw, 0.9rem);
    margin-bottom: 0.75rem;
}

.loading-message,
.no-data-message {
    text-align: center;
    padding: 1.5rem;
    font-size: clamp(0.75rem, 2vw, 0.9rem);
    color: #666;
}

/* ===== BACK BUTTON ===== */
.back-button {
    align-self: flex-start;
    padding: 0.5rem 1rem;
    font-size: clamp(0.75rem, 2vw, 0.9rem);
    border-radius: 6px;
    border: 2px solid #667eea;
    background: white;
    color: #667eea;
    cursor: pointer;
    transition: all 0.2s ease;
    margin-bottom: 0.75rem;
}

.back-button:hover {
    background: #667eea;
    color: #fff;
}

/* ===== TABLE AREA (ยืด + scroll เฉพาะจุด) ===== */
.table-wrapper {
    width: 100%;
    flex: 1;
    /* 👈 ดันให้กินพื้นที่ที่เหลือ */
    overflow: auto;
    /* 👈 scroll แค่ตาราง */
}

/* ===== TABLE ===== */
.data-table {
    width: 100%;
    min-width: 700px;
    border-collapse: collapse;
    font-size: clamp(0.7rem, 1.8vw, 0.9rem);
}

.data-table thead {
    background: #f5f5f5;
    position: sticky;
    /* 👈 Header ลอย */
    top: 0;
    z-index: 1;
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

/* ===== DATATABLES ===== */
:deep(.dataTables_wrapper) {
    height: 100%;
    display: flex;
    flex-direction: column;
}

:deep(.dataTables_length),
:deep(.dataTables_filter),
:deep(.dataTables_info),
:deep(.dataTables_paginate) {
    font-size: clamp(0.65rem, 1.8vw, 0.85rem);
}

/* ===== MOBILE ===== */
@media (max-width: 480px) {
    .processMaster-box {
        border-radius: 0;
        max-width: none;
    }

    .data-table {
        min-width: 600px;
    }
}

/* ===== LARGE SCREEN ===== */
@media (min-width: 1600px) {
    .processMaster-box {
        max-width: 1400px;
    }
}
</style>
