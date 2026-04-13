<script lang="ts" setup>
import { LogIn, User, KeyRound } from '@lucide/vue';
import { ref } from 'vue';
import { env } from '@/config/env';
import authService from '@/services/auth.service';

const data = {
  email: '',
  password: '',
};  

const login = async () => {
  const result = await authService.login(data);
  console.log(result);
};
</script>

<template>
  <div class="flex flex-col items-center justify-center h-dvh">
        <fieldset class="fieldset bg-base-200 border-base-300 rounded-box w-xs border p-4">
            <legend class="fieldset-legend">Acceso al Sistema</legend>

            <div class="flex items-center gap-2">
                <User />
                <input type="email" class="input" placeholder="Email" v-model="data.email" />
            </div>

            <div class="flex items-center gap-2">
                <KeyRound />
                <input type="password" class="input" placeholder="Password" v-model="data.password" />
            </div>

            <button class="btn btn-neutral mt-4" @click="login">
              <LogIn />
              ACCEDER
            </button>
        </fieldset>
 
  </div>
</template>
