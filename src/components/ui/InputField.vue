<template>
  <div class="input-wrapper">
    <label v-if="label" :for="id">{{ label }}<span v-if="required" class="required">*</span></label>
    <input
        :id="id"
        :type="type"
        :placeholder="placeholder"
        v-model="modelValueInternal"
        @blur="handleBlur"
        @change="$emit('handleValid', $event)"
        :class="{ 'input-error': errorMessage }"
    />
  </div>
</template>

<script setup>

import { ref, watch} from 'vue';

const props = defineProps({

  modelValue: [String, Number],
  label: String,
  placeholder: String,
  type: {
    type: String,
    default: 'text',
  },

  id: String,
  required: {
    type: Boolean,
    default: false
  },
  validator: Function
});

const emit = defineEmits(['update:modelValue']);

const modelValueInternal = ref(props.modelValue);
const errorMessage = ref('');

watch(() => props.modelValue, (val) => {
  modelValueInternal.value = val;
});

watch(modelValueInternal, (val) => {
  emit('update:modelValue', val);
});
const handleBlur = () => {
  if (props.required && !modelValueInternal.value) {
    errorMessage.value = 'This field is required';
  } else if (props.validator) {
    const result = props.validator(modelValueInternal.value);
    errorMessage.value = result || '';
  } else {
    errorMessage.value = '';
  }
};
</script>

<style  lang="scss" scoped>

@import '../../assets/styles/main.scss';

.input-wrapper {

 @include flex-coumn1;
  margin-bottom: 15px;
}
label {
  text-align: left;
}
input {
  padding: 8px;
  border: 1px solid $light-gray-clolor;
  border-radius: 4px;
}

.required {
  color: $color-red;
}

.input-error {
  border-color: $color-red;
}

.error {
  color: $color-red;
  font-size: $font-size-16;
  margin-top: 4px;
}
</style>
