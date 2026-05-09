<script setup lang="ts"></script>

<template>
  <div class="surface overflow-hidden">
    <el-skeleton animated>
      <template #template>
        <el-skeleton-item variant="image" class="!w-full !h-44" />
        <div class="p-5 space-y-3">
          <el-skeleton-item variant="text" class="!w-1/3" />
          <el-skeleton-item variant="h3" class="!w-3/4" />
          <el-skeleton-item variant="text" />
          <el-skeleton-item variant="text" class="!w-5/6" />
          <div class="flex items-center gap-3 pt-2">
            <el-skeleton-item variant="circle" class="!w-7 !h-7" />
            <el-skeleton-item variant="text" class="!w-1/3" />
          </div>
        </div>
      </template>
    </el-skeleton>
  </div>
</template>
