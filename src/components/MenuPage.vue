<template>
  <div class="menu-container">
    <div class="menu-box">
      <h1>เมนูหลัก</h1>
      <p class="menu-subtitle">ระบบจัดการ</p>

      <div class="menu-buttons">
        <!-- Process Master -->
        <button class="menu-button" @click="handleProcessMaster">
          <span class="button-title">Process Master</span>
          <span class="button-icon">→</span>
        </button>

        <!-- Material Master -->
        <button class="menu-button" @click="handleMaterialMaster">
          <span class="button-title">Material Master</span>
          <span class="button-icon">→</span>
        </button>

        <button class="menu-button" @click="handlePackageMaster">
          <span class="button-title">Package Master</span>
          <span class="button-icon">→</span>
        </button>
      </div>

      <button class="logout-button" @click="handleLogout">
        ออกจากระบบ
      </button>
    </div>
  </div>
</template>

<script setup>
import { useRouter } from 'vue-router'
const router = useRouter()

const handleProcessMaster = () => {
  router.push('/processmaster')
}

const handleMaterialMaster = () => {
  router.push('/materialmaster')
}

const handlePackageMaster = () => {
  router.push('/packagemaster')
}

const handleLogout = () => {
  localStorage.clear()
  router.replace('/')
}
</script>


<style scoped>
.menu-container {
  width: 100vw;
  height: 100vh;
  min-height: 100svh;
  /* รองรับมือถือรุ่นใหม่ */
  display: flex;
  justify-content: center;
  align-items: center;
  background: linear-gradient(135deg, #ea6666 0%, #764ba2 100%);
  font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
}


.menu-box {
  background: white;
  padding: 3rem;
  border-radius: 10px;
  box-shadow: 0 10px 25px rgba(0, 0, 0, 0.2);
  width: 100%;
  max-width: 600px;
}

h1 {
  text-align: center;
  color: #333;
  margin: 0 0 0.5rem 0;
  font-size: 2rem;
}

.menu-subtitle {
  text-align: center;
  color: #666;
  margin: 0 0 2rem 0;
  font-size: 0.9rem;
}

.menu-buttons {
  display: flex;
  flex-direction: column;
  gap: 1rem;
}

.menu-button {
  padding: 1rem;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: white;
  border: none;
  border-radius: 5px;
  font-size: 1rem;
  font-weight: 600;
  cursor: pointer;
  transition: transform 0.2s, box-shadow 0.2s;
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.menu-button:hover {
  transform: translateY(-2px);
  box-shadow: 0 5px 15px rgba(102, 126, 234, 0.4);
}

.menu-button:active {
  transform: translateY(0);
}

.button-title {
  flex: 1;
  text-align: left;
}

.button-icon {
  font-size: 1.2rem;
}

.logout-button {
  width: 100%;
  padding: 0.75rem;
  background: #dc3545;
  color: white;
  border: none;
  border-radius: 5px;
  font-size: 0.9rem;
  font-weight: 600;
  cursor: pointer;
  transition: transform 0.2s, box-shadow 0.2s;
  margin-top: 1.5rem;
}

.logout-button:hover {
  transform: translateY(-2px);
  box-shadow: 0 5px 15px rgba(220, 53, 69, 0.4);
}

.logout-button:active {
  transform: translateY(0);
}

@media (max-width: 768px) {
  .menu-box {
    padding: 2rem 1.5rem;
    margin: 1rem;
    max-width: 400px;
  }

  h1 {
    font-size: 1.75rem;
  }

  .menu-subtitle {
    font-size: 0.85rem;
  }

  .menu-button {
    font-size: 0.95rem;
    padding: 0.9rem;
  }

  .page-container {
    padding: 1rem;
  }
}

@media (max-width: 480px) {
  .menu-box {
    padding: 1.5rem;
    margin: 0.5rem;
    max-width: 300px;
  }

  h1 {
    font-size: 1.35rem;
  }

  .menu-subtitle {
    font-size: 0.8rem;
    margin-bottom: 1.5rem;
  }

  .menu-button {
    font-size: 0.85rem;
    padding: 0.75rem;
  }

  .button-title {
    font-size: 0.9rem;
  }

  .button-icon {
    font-size: 1rem;
  }

  .back-button {
    padding: 0.4rem 0.8rem;
    font-size: 0.8rem;
  }

  .page-container {
    padding: 0.75rem;
  }
}

@media (min-width: 769px) and (max-width: 1024px) {
  .menu-box {
    max-width: 450px;
  }
}

@media (min-width: 1025px) {
  .menu-container {
    padding: 0;
  }

  .page-container {
    padding: 3rem;
  }
}
</style>
