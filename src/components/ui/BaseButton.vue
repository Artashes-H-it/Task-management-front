<template>
  <button
      :class="['btn', `btn--${btnType}`, { 'btn--disabled': disabled }]"
      :disabled="disabled"
      @click="$emit('click', $event)"
      :type="type"
  >
    <slot />
  </button>
</template>

<script>
export default {
  name: 'BaseButton',
  props: {
    btnType: {
      type: String,
      default: 'primary'
    },
    disabled: {
      type: Boolean,
      default: false
    },
    type: {
      type: String,
      default: 'button'
    }
  }
}
</script>

<style lang="scss">
@import '../../assets/styles/main.scss';

.btn {
  padding: 10px 20px;
  border: none;
  border-radius: 6px;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.2s ease-in-out;

  &--primary {
    background-color: $primary-color;
    color: $white-color;

    &:hover {
      background-color: darken($primary-color, 50%);
    }
  }

  &--secondary {
    background-color: $light-blue-clolor;
    color: $primary-color;

    &:hover {
      background-color: lighten($light-blue-clolor, 10%);
    }
  }

  &--danger {
    background-color: #e74c3c;
    color: $white-color;

    &:hover {
      background-color: darken(#e74c3c, 10%);
    }
  }

  &--disabled {
    cursor: not-allowed;
    opacity: 0.6;
  }
}
</style>
