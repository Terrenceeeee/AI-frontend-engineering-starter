<script setup lang="ts">
const projectName = 'PR Sentinel';
</script>

<template>
  <main class="shell">
    <section class="status-panel" aria-labelledby="project-title">
      <p class="eyebrow">AI CODE REVIEW AGENT</p>
      <h1 id="project-title">
        {{ projectName }}
      </h1>
      <p class="phase">Version 1.0 · Phase 1</p>
      <el-tag type="success" effect="dark"> Frontend is running </el-tag>
    </section>
  </main>
</template>
