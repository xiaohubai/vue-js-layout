<template>
  <div class="flex h-screen flex-col overflow-hidden bg-canvas font-sans">
    <!-- Header -->
    <header class="flex h-[4.5rem] shrink-0 items-center justify-between px-8">
      <!-- 左：logo -->
      <div class="flex items-center">
        <img :src="logo" alt="logo" class="h-6 w-6" />
        <span class="ml-2 font-display text-xl text-ink">{{ logoName }}</span>
      </div>

      <!-- 中：菜单 -->
      <nav class="flex items-center gap-4">
        <button
          v-for="item in navItems"
          :key="item"
          type="button"
          class="flex items-center gap-1 py-6 text-[15px] font-medium text-body transition hover:text-ink"
        >
          {{ item }}
          <ChevronDown class="h-3 w-3 text-body" />
        </button>
      </nav>

      <!-- 右：按钮 -->
      <div class="flex items-center gap-3">
        <button
          type="button"
          class="flex h-9 items-center justify-center whitespace-nowrap rounded-lg border border-hairline bg-canvas px-4 text-sm font-medium text-ink transition hover:bg-surface-soft"
        >
          Contact sales
        </button>
        <button
          type="button"
          class="flex h-11 items-center justify-center whitespace-nowrap rounded-[0.6rem] bg-primary px-4 text-sm font-medium text-on-primary transition hover:bg-primary-active hover:scale-[1.02] active:scale-[0.99]"
        >
          Try Claude
        </button>
      </div>
    </header>

    <!-- 主体 -->
    <div class="grid flex-1 grid-cols-1 overflow-hidden lg:grid-cols-2">
      <!-- 左侧：文案 + 登录卡片 -->
      <div
        class="flex items-center justify-center overflow-y-auto px-8 py-6"
      >
        <div class="flex w-full max-w-md flex-col items-center">
          <div class="w-full text-center">
            <h1
              class="font-display select-none text-[3.2rem] leading-[1.05] text-ink [font-feature-settings:'liga'_1] min-[350px]:text-[3.2rem] min-[500px]:text-[3.5rem]"
            >
              Question what's<br />next
            </h1>
            <p
              class="mt-4 text-pretty text-base leading-snug text-ink md:text-lg"
            >
              Your thinking partner for big ambitions
            </p>
          </div>

          <!-- 登录卡片 -->
          <div
            class="mt-8 mx-4 flex w-full max-w-md flex-col gap-2 rounded-[2rem] border-[0.5px] border-hairline bg-canvas p-7 text-center shadow-[0_4px_24px_0_rgba(0,0,0,0.016),0_4px_32px_0_rgba(0,0,0,0.016),0_2px_64px_0_rgba(0,0,0,0.012),0_16px_32px_0_rgba(0,0,0,0.012)] sm:mx-auto sm:min-w-xs [&_label]:hidden"
          >
            <div class="flex flex-col gap-5">
              <div class="flex flex-col gap-3">
                <button
                  type="button"
                  @click="onThirdParty"
                  class="inline-flex h-11 w-full min-w-[6rem] items-center justify-center gap-2 overflow-hidden rounded-[0.6rem] border-[0.5px] border-hairline px-5 text-base font-semibold text-ink transition hover:bg-surface-soft disabled:opacity-50"
                >
                  <svg viewBox="0 0 24 24" class="h-4 w-4 shrink-0">
                    <path
                      fill="#4285F4"
                      d="M23.52 12.27c0-.79-.07-1.54-.2-2.27H12v4.51h6.47c-.28 1.5-1.13 2.77-2.41 3.62v3.01h3.86c2.26-2.08 3.6-5.16 3.6-8.87Z"
                    />
                    <path
                      fill="#34A853"
                      d="M12 24c3.24 0 5.95-1.07 7.92-2.9l-3.86-3.01c-1.07.72-2.45 1.15-4.06 1.15-3.13 0-5.78-2.11-6.73-4.96H1.27v3.11C3.22 21.3 7.28 24 12 24Z"
                    />
                    <path
                      fill="#FBBC05"
                      d="M5.27 14.28A7.14 7.14 0 0 1 4.9 12c0-.79.14-1.56.37-2.28V6.61H1.27A11.98 11.98 0 0 0 0 12c0 1.93.46 3.76 1.27 5.39l4-3.11Z"
                    />
                    <path
                      fill="#EA4335"
                      d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 7.28 0 3.22 2.7 1.27 6.61l4 3.11C6.22 6.86 8.87 4.75 12 4.75Z"
                    />
                  </svg>
                  Continue with Google
                </button>

                <p
                  class="pb-px text-center text-xs uppercase text-muted-soft"
                >
                  or
                </p>

                <form class="flex flex-col gap-4" @submit.prevent="onSubmit">
                  <input
                    v-model="form.username"
                    autocomplete="username"
                    aria-label="用户名"
                    placeholder="请输入用户名"
                    class="h-11 w-full rounded-md bg-surface-soft px-4 text-[16px] text-ink outline-none transition placeholder:text-muted-soft focus-visible:bg-canvas focus-visible:ring-2 focus-visible:ring-primary/20"
                  />
                  <input
                    v-model="form.password"
                    type="password"
                    autocomplete="current-password"
                    aria-label="密码"
                    placeholder="请输入密码"
                    class="h-11 w-full rounded-md bg-surface-soft px-4 text-[16px] text-ink outline-none transition placeholder:text-muted-soft focus-visible:bg-canvas focus-visible:ring-2 focus-visible:ring-primary/20"
                  />
                  <div class="flex gap-3">
                    <input
                      v-model="form.captcha"
                      autocomplete="off"
                      aria-label="验证码"
                      placeholder="请输入验证码"
                      class="h-11 w-full flex-1 rounded-md bg-surface-soft px-4 text-[16px] text-ink outline-none transition placeholder:text-muted-soft focus-visible:bg-canvas focus-visible:ring-2 focus-visible:ring-primary/20"
                    />
                    <button
                      type="button"
                      aria-label="点击刷新验证码"
                      @click="refreshCaptcha"
                      class="h-11 w-44 shrink-0 overflow-hidden rounded-[0.6rem] border-[0.5px] border-hairline transition hover:opacity-80"
                    >
                      <img
                        :src="captchaPic"
                        alt="验证码"
                        class="h-full w-full object-cover"
                      />
                    </button>
                  </div>

                  <div class="flex items-center justify-end">
                    <a
                      class="cursor-pointer text-base font-medium text-body transition hover:text-ink"
                    >
                      Forgot your password?
                    </a>
                  </div>

                  <button
                    type="submit"
                    :disabled="loading"
                    class="h-11 w-full rounded-md bg-primary px-4 text-base font-medium text-on-primary transition hover:bg-primary-active disabled:opacity-50"
                  >
                    {{ loading ? "Signing in…" : "Sign in to your account" }}
                  </button>

                  <p class="text-center text-base text-body">
                    Don't have an account?
                    <a
                      class="cursor-pointer font-medium text-ink underline underline-offset-2"
                      >Sign up</a
                    >
                  </p>
                </form>

                <p v-if="notice" class="text-center text-base text-body">
                  {{ notice }}
                </p>
                <p v-if="error" class="text-center text-base text-error">
                  {{ error }}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- 右侧：gif 展示（套参考 video 框样式） -->
      <div
        class="hidden items-center justify-start overflow-hidden px-6 py-6 lg:flex lg:pl-16"
      >
        <div
          class="relative aspect-[1080/1350] w-full max-w-xl animate-in fade-in slide-in-from-bottom-4 overflow-hidden rounded-2xl bg-surface-card shadow-[0_4px_24px_0_rgba(0,0,0,0.016),0_4px_32px_0_rgba(0,0,0,0.016),0_2px_64px_0_rgba(0,0,0,0.012),0_16px_32px_0_rgba(0,0,0,0.012)] duration-700 xl:max-w-[calc((100svh-9rem)*1080/1350)]"
        >
          <img
            :src="loginGif"
            alt="Claude 产品演示"
            class="h-full w-full object-cover"
          />
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { onMounted, reactive, ref } from "vue";
import { useRouter } from "vue-router";
import { login, getUserInfo } from "@/api/user";
import { getCaptcha } from "@/api/captcha";
import { useUserStore } from "@/pinia/modules/user";
import { ChevronDown } from "@lucide/vue";
import logo from "@/assets/logo.svg";
import loginGif from "@/assets/login.gif";

const navItems = ["大模型", "价格"];
const logoName = import.meta.env.VITE_LOGO_NAME;

const router = useRouter();
const userStore = useUserStore();

const form = reactive({ username: "", password: "", captcha: "" });
const loading = ref(false);
const error = ref("");
const notice = ref("");
const captchaID = ref("");
const captchaPic = ref("");

async function refreshCaptcha() {
  const data = await getCaptcha();
  captchaID.value = data.id;
  captchaPic.value = data.picture;
}
onMounted(refreshCaptcha);

function onThirdParty() {
  // 仅视觉占位：无真实 OAuth 后端
  notice.value = "Google 登录为演示占位，请使用账号密码登录";
  error.value = "";
}

async function onSubmit() {
  error.value = "";
  notice.value = "";
  loading.value = true;
  try {
    const { token } = await login({
      username: form.username,
      password: form.password,
      captcha: form.captcha,
      captchaID: captchaID.value,
    });
    const info = await getUserInfo();
    userStore.setUserInfo({ token, ...info });
    router.push("/");
  } catch (e) {
    error.value = e?.message || "登录失败";
    form.captcha = "";
    refreshCaptcha();
  } finally {
    loading.value = false;
  }
}
</script>
