<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import Swal from 'sweetalert2'



const router = useRouter()
const employeeId = ref('')
const isLoading = ref(false)
const errorMessage = ref('')

const handleLogin = async () => {
  errorMessage.value = ''

  if (!employeeId.value) {
    errorMessage.value = 'กรุณากรอกรหัสพนักงาน'
    return
  }

  isLoading.value = true

  try {
    const apiBaseUrl = import.meta.env.VITE_API_BASE_URL

    // ✅ ใช้ GET (เหมือนเดิม)
    const response = await fetch(
      `${apiBaseUrl}/api/employees/${employeeId.value}`
    )

    if (!response.ok) {
      errorMessage.value =
        response.status === 404
          ? 'ไม่พบรหัสพนักงาน'
          : 'เกิดข้อผิดพลาดจากเซิร์ฟเวอร์'
      return
    }

    const result = await response.json()
    const employee = result.data?.[0]

    if (!employee) {
      errorMessage.value = 'ไม่พบข้อมูลพนักงาน'
      return
    }

    // ❌ พนักงานลาออก
    if (employee.NMINOP?.trim().startsWith('$')) {
      errorMessage.value = 'พนักงานที่ลาออกแล้วไม่สามารถเข้าระบบได้'
      return
    }

    // ✅ Login สำเร็จ
    localStorage.setItem('isLogin', 'true')
    localStorage.setItem('employeeId', employeeId.value)
    localStorage.setItem('employeeName', employee.NMINOP || '')

    // 🔔 Toast มุมขวาบน
    Swal.fire({
      toast: true,
      position: 'top-end',
      icon: 'success',
      title: `ยินดีต้อนรับ ${employee.NMINOP}`,
      showConfirmButton: false,
      timer: 2500,
      timerProgressBar: true,
      background: '#fff5f5',
      iconColor: '#7b1e24'
    })


    // 👉 หน่วงนิดนึงให้ toast โชว์ก่อน
    setTimeout(() => {
      router.replace('/menu')
    }, 1800)

    // 👉 ค่อยไปหน้าถัดไป
    router.replace('/menu')


    router.replace('/menu')

  } catch (error) {
    errorMessage.value = 'ไม่สามารถติดต่อเซิร์ฟเวอร์ได้'
  } finally {
    isLoading.value = false
  }
}

</script>



<template>
  <div class="login-container">
    <div class="login-box">
      <h1>เข้าสู่ระบบ</h1>
      <p class="login-subtitle">ระบบจัดการ</p>

      <form @submit.prevent="handleLogin">
        <!-- Employee ID -->
        <div class="form-group">
          <label for="employeeId">รหัสพนักงาน</label>
          <input id="employeeId" v-model="employeeId" type="text" class="form-input" placeholder="กรอกรหัสพนักงาน"
            :disabled="isLoading" />
        </div>

        <!-- Error -->
        <div v-if="errorMessage" class="error-message">
          {{ errorMessage }}
        </div>

        <!-- Submit -->
        <button type="submit" class="login-button" :disabled="isLoading">
          {{ isLoading ? 'กำลังเข้าสู่ระบบ...' : 'เข้าสู่ระบบ' }}
        </button>
      </form>
    </div>
  </div>
</template>


<style scoped>
/* ===== FULL SCREEN CONTAINER ===== */
.login-container {
  width: 100vw;
  height: 100vh;
  min-height: 100svh;
  /* มือถือใหม่ */
  display: flex;
  justify-content: center;
  align-items: center;
  background: linear-gradient(135deg, #ea6666 0%, #764ba2 100%);
  font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
  overflow: hidden;
}

/* ===== CARD ===== */
.login-box {
  width: 100%;
  max-width: 480px;
  background: #fff;
  padding: clamp(1.5rem, 4vw, 3rem);
  border-radius: 12px;
  box-shadow: 0 10px 25px rgba(0, 0, 0, 0.2);
}

/* ===== TEXT ===== */
h1 {
  text-align: center;
  font-size: clamp(1.4rem, 3vw, 2rem);
  color: #333;
  margin-bottom: 0.5rem;
}

.login-subtitle {
  text-align: center;
  font-size: clamp(0.8rem, 2vw, 0.95rem);
  color: #666;
  margin-bottom: clamp(1.5rem, 3vw, 2rem);
}

/* ===== FORM ===== */
.form-group {
  margin-bottom: 1.5rem;
}

label {
  display: block;
  margin-bottom: 0.5rem;
  font-size: clamp(0.8rem, 2vw, 0.9rem);
  color: #333;
}

.form-input {
  width: 100%;
  padding: clamp(0.6rem, 2.5vw, 0.75rem);
  font-size: clamp(0.85rem, 2vw, 1rem);
  border: 1px solid #ddd;
  border-radius: 6px;
}

.form-input:focus {
  outline: none;
  border-color: #667eea;
  box-shadow: 0 0 0 3px rgba(102, 126, 234, 0.15);
}

/* ===== ERROR ===== */
.error-message {
  background: #fee;
  color: #c00;
  padding: 0.75rem;
  border-left: 4px solid #c00;
  border-radius: 6px;
  margin-bottom: 1.5rem;
  font-size: 0.9rem;
}

/* ===== BUTTON ===== */
.login-button {
  width: 100%;
  padding: 0.75rem;
  font-size: 1rem;
  font-weight: 600;
  color: #fff;
  border: none;
  border-radius: 8px;
  cursor: pointer;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
}

/* ===== MOBILE = เต็มจอจริง ===== */
@media (max-width: 480px) {
  .login-box {
    max-width: none;
    width: 100%;
    height: 100%;
    border-radius: 0;
    display: flex;
    flex-direction: column;
    justify-content: center;
  }
}
</style>
