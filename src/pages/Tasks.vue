<script setup>
import BaseButton from "../components/ui/BaseButton.vue";
import Modal from "../components/Modal.vue";
import TaskList from "../components/TaskList.vue";
import {onMounted, reactive, ref, computed} from 'vue'
import { useRoute, useRouter } from 'vue-router'
import InputField from "../components/ui/InputField.vue";
import api from "../api/axios.js";
import loadGif from "../assets/icons/loading.gif"

const open = ref(false);
const title = ref('');
const description = ref('');
const startDate = ref('');
const endDate = ref('');
const selectedStatus = ref('');
const statuses = ref({});
const users = ref('');
const selectedUser = ref('');
const taskList = ref([]);
const loading = ref(false);
const editTaskId = ref(null);
const route = useRoute()
const router = useRouter()
const filters = ref({search: route.query.search || '', status_id: route.query.status_id || ''})

const errors = reactive({title: '', description: '', startDate: '', endDate: '', status: '', user: ''});


onMounted(() => {
  getStatuses();
  getAssigned();
  getTasks();
})
const createTaskModal = () => {
  open.value = true;
}
const handleCreate = async () => {
  loading.value = true;
  if (validateForm()) {
    const formData = new FormData();
    formData.append("title", title.value);
    formData.append("description", description.value);
    formData.append("start_date", startDate.value);
    formData.append("end_date", endDate.value);
    formData.append("status_id", selectedStatus.value);
    formData.append("user_id", selectedUser.value);

    try {
      const response = await api.post("/tasks", formData);
      if (response.status < 300) {
        loading.value = false;
        open.value = false;
        getTasks();

        title.value = '';
        description.value = '';
        startDate.value = '';
        endDate.value = '';
        selectedStatus.value = '';
        selectedUser.value = '';

        Object.keys(errors).forEach(key => errors[key] = '');
      }
    } catch (error) {
      alert("Error on time creating", error);
    }
  }
}

const validateForm = () => {
  let isValid = true

  Object.keys(errors).forEach(key => errors[key] = '')

  if (!title.value.trim()) {
    errors.title = 'Title is required'
    isValid = false
  }

  if (!description.value.trim()) {
    errors.description = 'Description is required'
    isValid = false
  }

  if (!startDate.value) {
    errors.startDate = 'Start date is required'
    isValid = false
  }

  if (!endDate.value) {
    errors.endDate = 'End date is required'
    isValid = false
  } else if (startDate.value && endDate.value < startDate.value) {
    errors.endDate = 'End date cannot be before start date'
    isValid = false
  }
  if (!selectedStatus.value) {
    errors.status = 'Status is required'
    isValid = false
  }
  if (!selectedUser.value) {
    errors.user = 'User is required'
    isValid = false
  }
  return isValid
}

const handleValid = () => {
  validateForm();
  loading.value = false;
}
const clearFilters = async () => {
  filters.value = { search: '', status_id: '' }
 await router.replace({ query: {} })
 await taskFilter();
}

const hasFilters = computed(() => {
  return filters.value.search !== '' || filters.value.status_id !== ''
})
const taskFilter = () => {
  router.replace({ query: { ...filters.value } })
     getTasks();
}
const getTasks = async () => {
  try {
    const params = {};

    if (filters.value.search) params.search = filters.value.search
    if (filters.value.status_id) params.status_id = filters.value.status_id

    const response = await api.get("/tasks", { params });
    taskList.value = response.data;
  } catch (error) {
    alert("Error on time geting tasks", error);
  }
}
const getStatuses = async () => {
  try {
    const response = await api.get("/statuses");
    statuses.value = response.data;
  } catch (error) {
    alert("Error on time geting statuses", error);
  }
}

const getAssigned = async () => {
  try {
    const response = await api.get("/assigned_user");
    users.value = response.data;
  } catch (error) {
    alert("Error on time geting users", error);
  }
}

const deleteTask = async (id) => {
  try {
    const response = await api.delete(`/tasks/${id}`);
    getTasks();
  } catch (error) {
    alert("Error on time deletd", error);
  }
}

const openEditTask = (task) => {

  open.value = true;
  editTaskId.value = task.id;
  title.value = task.title;
  description.value = task.description;
  startDate.value = task.start_date;
  endDate.value = task.end_date;

  const status = statuses.value.find(({id}) => id == task.status_id);
  if (status) {
    selectedStatus.value = Number(status.id);
  } else {
    selectedStatus.value = ''
  }
  const user = users.value.find(({id}) => id == task?.users[0]?.id)
  if (user) {
    selectedUser.value = Number(user.id);
  } else {
    selectedUser.value = ''
  }
}

const handleEdit = async (task) => {

  if (validateForm()) {
    const formData = new FormData();
    formData.append('_method', 'PUT');
    formData.append("title", title.value);
    formData.append("description", description.value);
    formData.append("start_date", startDate.value);
    formData.append("end_date", endDate.value);
    formData.append("status_id", selectedStatus.value);
    formData.append("user_id", selectedUser.value);

    try {
      const response = await api.post(`/tasks/${task}`, formData, {
        headers: { 'Content-Type': 'multipart/form-data' },
        params: { _method: 'PUT' }
      });

      if (response.status < 300) {
        loading.value = false;
        open.value = false;
        editTaskId.value = null;

        getTasks();

        title.value = '';
        description.value = '';
        startDate.value = '';
        endDate.value = '';
        selectedStatus.value = '';
        selectedUser.value = '';

        Object.keys(errors).forEach(key => errors[key] = '');
      }
    } catch (error) {
      alert("Error on time editing", error);
    }
  }
}

</script>

<template>
  <div class="wrap-kanban">
    <div class="tasks">
      <h1>Tasks</h1>
      <BaseButton @click="createTaskModal">Create</BaseButton>
    </div>
    <div class="wrap-search">
      <div class="form-group">
        <InputField
            v-model="filters.search"
            label="Search by title"
            type="text"
            placeholder="Enter your text"
            :required="true"
            @input="taskFilter"
        />
      </div>
      <div class="form-group">
        <label class="status" for="status">Choose status<span class="required"></span></label>
        <select id="status" @change="taskFilter" v-model="filters.status_id">
          <option disabled value="">Select status</option>
          <option v-for="status in statuses" :key="status" :value="status.id">
            {{ status.name }}
          </option>
        </select>
      </div>
      <BaseButton @click="clearFilters" :disabled="!hasFilters">Clear</BaseButton>
    </div>
    <template v-if="statuses.length > 0">
      <TaskList
          :tasks="taskList"
          :statuses="statuses"
          @delete-task="deleteTask"
          @edit-task="openEditTask"/>
    </template>
    <template v-else>
      <img class="loading" :src="loadGif" alt="Loading...">
    </template>
    <Modal :visible="open" @close="open = false">
      <h3>Create task</h3>
      <form @submit.prevent="editTaskId ? handleEdit( editTaskId) : handleCreate()">
        <div class="form-group">
          <InputField
              v-model="title"
              label="Title"
              type="text"
              placeholder="Enter your title"
              :required="true"
              @handle-valid="handleValid"
          />
          <span v-if="errors.title" class="error">{{ errors.title }}</span>
        </div>
        <div class="form-group">
          <InputField
              v-model="description"
              label="Description"
              type="text"
              placeholder="Enter your description"
              :required="true"
              @handle-valid="handleValid"
          />
          <span v-if="errors.description" class="error">{{ errors.description }}</span>
        </div>
        <div class="form-group">
          <InputField
              v-model="startDate"
              label="Start date"
              type="date"
              placeholder="Select date"
              :required="true"
              @handle-valid="handleValid"
          />
          <span v-if="errors.startDate" class="error">{{ errors.startDate }}</span>
        </div>
        <div class="form-group">
          <InputField
              v-model="endDate"
              label="End date"
              type="date"
              placeholder="Select date"
              :required="true"
              @handle-valid="handleValid"
          />
          <span v-if="errors.endDate" class="error">{{ errors.endDate }}</span>
        </div>
        <div class="form-group">
          <label class="status" for="users">Users<span class="required">*</span></label>
          <select id="users" v-model="selectedUser" @change="handleValid">
            <option disabled value="">Select user</option>
            <option v-for="user in users" :key="user" :value="user.id">
              {{ user.email }}
            </option>
          </select>
          <span v-if="errors.user" class="error">{{ errors.user }}</span>
          <!--        <p>Selected: {{ selectedUser.id }}</p>-->
        </div>
        <div class="form-group">
          <label class="status" for="status">Status<span class="required">*</span></label>
          <select id="status" v-model="selectedStatus" @change="handleValid">
            <option disabled value="">Select status</option>
            <option v-for="status in statuses" :key="status" :value="status.id">
              {{ status.name }}
            </option>
          </select>
          <span v-if="errors.status" class="error">{{ errors.status }}</span>
        </div>
        <div class="btn-block">
          <BaseButton @click="open = false">Close</BaseButton>
          <BaseButton v-if="!editTaskId" type="submit" :disabled="loading">{{ loading ? 'Creating ...' : 'Create' }}</BaseButton>
          <BaseButton v-else type="submit" :disabled="loading">{{ loading ? 'Creating ...' : 'Edit' }}</BaseButton>
        </div>
      </form>
    </Modal>
  </div>
</template>

<style lang="scss" scoped>

@import '../assets/styles/main.scss';

.wrap-kanban {
  overflow: auto;
}

select {
  width: 100%;
  padding: 6px 10px;
  border-radius: 4px;
  border: 1px solid #ccc;
}

label.status {
  display: block;
  width: 100%;
  text-align: left;
}

.required {
  color: $color-red;
}

.error {
  color: red;
  font-size: $font-size-16;
}

.btn-block {
  margin: 0 auto;
  width: 80%;
  display: flex;
  justify-content: space-around;
  padding: 15px;
}

.wrap-search{
  @include flex-space-between-align-start;
  width: 40%;

  button{
    margin-top: 15px;
  }
  .form-group{
    width: 35%;
  }
}

.loading {
  width: 40px;
}
</style>