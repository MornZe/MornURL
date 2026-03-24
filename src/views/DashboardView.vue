<script setup lang="ts">
import { ref, computed } from 'vue'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Badge } from '@/components/ui/badge'
import { Switch } from '@/components/ui/switch'
import { Dialog, DialogTrigger, DialogContent, DialogHeader, DialogFooter, DialogTitle } from '@/components/ui/dialog'
import { Table, TableHeader, TableRow, TableHead, TableCell } from '@/components/ui/table'
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '@/components/ui/card'
import {
  Link, Lock, Calendar, Trash2, Edit2, Copy, Check, LogOut,
  BarChart3, Zap, Wand2, ArrowLeft
} from 'lucide-vue-next'

interface ShortURL {
  id: number
  short_code: string
  original_url: string
  has_password: boolean
  expires_at: string | null
  is_disabled: boolean
  click_count: number
  created_at: string
  updated_at: string
}

const adminToken = ref('')
const isAuthenticated = ref(false)
const isLoading = ref(false)
const error = ref('')
const shortURLs = ref<ShortURL[]>([])
const copiedId = ref<number | null>(null)

const createForm = ref({
  original_url: '',
  short_code: '',
  password: '',
  expires_at: '',
})
const isCreating = ref(false)
const createError = ref('')
const createdResult = ref<ShortURL | null>(null)

const editingId = ref<number | null>(null)
const editForm = ref({
  original_url: '',
  short_code: '',
  password: '',
  expires_at: '',
  is_disabled: false,
})

const baseUrl = typeof window !== 'undefined' ? window.location.origin : ''

function login() {
  error.value = ''
  if (!adminToken.value.trim()) {
    error.value = '请输入访问 Token'
    return
  }
  localStorage.setItem('admin_token', adminToken.value.trim())
  loadShortURLs()
}

function logout() {
  localStorage.removeItem('admin_token')
  adminToken.value = ''
  isAuthenticated.value = false
  shortURLs.value = []
  createdResult.value = null
  createForm.value = { original_url: '', short_code: '', password: '', expires_at: '' }
}

async function loadShortURLs() {
  const token = localStorage.getItem('admin_token')
  if (!token) return

  adminToken.value = token
  isAuthenticated.value = true
  isLoading.value = true
  error.value = ''

  try {
    const response = await fetch('/api/admin', {
      headers: { 'Authorization': `Bearer ${token}` },
    })
    const data = await response.json()
    if (!response.ok) throw new Error(data.message || '验证失败')
    shortURLs.value = data.data
  } catch (err: any) {
    error.value = err.message
    isAuthenticated.value = false
    adminToken.value = ''
    localStorage.removeItem('admin_token')
  } finally {
    isLoading.value = false
  }
}

async function createShortURL() {
  const token = localStorage.getItem('admin_token')
  if (!token) return

  isCreating.value = true
  createError.value = ''
  createdResult.value = null

  try {
    const response = await fetch('/api/short-url', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        original_url: createForm.value.original_url,
        short_code: createForm.value.short_code || undefined,
        password: createForm.value.password || undefined,
        expires_at: createForm.value.expires_at || undefined,
      }),
    })
    const data = await response.json()
    if (!response.ok) throw new Error(data.message || '创建失败')
    createdResult.value = data.data
    createForm.value = { original_url: '', short_code: '', password: '', expires_at: '' }
    loadShortURLs()
  } catch (err: any) {
    createError.value = err.message
  } finally {
    isCreating.value = false
  }
}

async function deleteShortURL(id: number) {
  if (!confirm('确定要删除这个短链接吗？')) return
  const token = localStorage.getItem('admin_token')
  if (!token) return

  try {
    const response = await fetch(`/api/admin?id=${id}`, {
      method: 'DELETE',
      headers: { 'Authorization': `Bearer ${token}` },
    })
    if (!response.ok) {
      const data = await response.json()
      throw new Error(data.message || '删除失败')
    }
    shortURLs.value = shortURLs.value.filter(url => url.id !== id)
    if (createdResult.value?.id === id) createdResult.value = null
  } catch (err: any) {
    alert(err.message || '删除失败')
  }
}

function openEdit(url: ShortURL) {
  editingId.value = url.id
  editForm.value = {
    original_url: url.original_url,
    short_code: url.short_code,
    password: '',
    expires_at: url.expires_at ? new Date(url.expires_at).toISOString().slice(0, 16) : '',
    is_disabled: url.is_disabled,
  }
}

async function saveEdit() {
  const token = localStorage.getItem('admin_token')
  if (!token || editingId.value === null) return

  try {
    const response = await fetch(`/api/admin?id=${editingId.value}`, {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${token}`,
      },
      body: JSON.stringify({
        original_url: editForm.value.original_url,
        short_code: editForm.value.short_code,
        password: editForm.value.password || undefined,
        expires_at: editForm.value.expires_at || undefined,
        is_disabled: editForm.value.is_disabled,
      }),
    })
    const data = await response.json()
    if (!response.ok) throw new Error(data.message || '更新失败')
    const index = shortURLs.value.findIndex(url => url.id === editingId.value)
    if (index !== -1) shortURLs.value[index] = data.data
    editingId.value = null
    loadShortURLs()
  } catch (err: any) {
    alert(err.message || '更新失败')
  }
}

async function toggleDisabled(url: ShortURL) {
  const token = localStorage.getItem('admin_token')
  if (!token) return

  try {
    const response = await fetch(`/api/admin?id=${url.id}`, {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${token}`,
      },
      body: JSON.stringify({ is_disabled: !url.is_disabled }),
    })
    const data = await response.json()
    if (!response.ok) throw new Error(data.message || '更新失败')
    const index = shortURLs.value.findIndex(u => u.id === url.id)
    if (index !== -1) shortURLs.value[index] = data.data
  } catch (err: any) {
    alert(err.message || '更新失败')
  }
}

async function copyToClipboard(text: string, id: number) {
  try {
    await navigator.clipboard.writeText(text)
    copiedId.value = id
    setTimeout(() => { copiedId.value = null }, 2000)
  } catch {
    const textarea = document.createElement('textarea')
    textarea.value = text
    document.body.appendChild(textarea)
    textarea.select()
    document.execCommand('copy')
    document.body.removeChild(textarea)
    copiedId.value = id
    setTimeout(() => { copiedId.value = null }, 2000)
  }
}

if (typeof localStorage !== 'undefined') {
  const savedToken = localStorage.getItem('admin_token')
  if (savedToken) {
    adminToken.value = savedToken
    loadShortURLs()
  }
}

const totalClicks = computed(() => {
  return shortURLs.value.reduce((sum, url) => sum + url.click_count, 0)
})
</script>

<template>
  <div class="min-h-screen bg-background">
    <!-- 网格背景 -->
    <div class="fixed inset-0 bg-[linear-gradient(to_right,#80808008_1px,transparent_1px),linear-gradient(to_bottom,#80808008_1px,transparent_1px)] bg-[size:24px_24px]" />

    <div class="relative">
      <!-- Header -->
      <header class="border-b border-border/40 sticky top-0 z-50 bg-background/80 backdrop-blur">
        <div class="container mx-auto px-4 py-3 flex items-center justify-between max-w-6xl">
          <a href="/" class="flex items-center gap-2.5">
            <img src="/logo.svg" alt="MornURL" class="w-7 h-7" />
            <div>
              <h1 class="font-bold text-sm">MornURL</h1>
              <p class="text-xs text-muted-foreground">控制台</p>
            </div>
          </a>
          <div class="flex items-center gap-2">
            <a href="/" class="text-sm text-muted-foreground hover:text-foreground transition-colors flex items-center gap-1">
              <ArrowLeft class="w-3 h-3" />
              首页
            </a>
            <Button v-if="isAuthenticated" @click="logout" variant="ghost" size="sm">
              <LogOut class="w-4 h-4" />
            </Button>
          </div>
        </div>
      </header>

      <div class="container mx-auto px-4 py-8 max-w-6xl">
        <!-- Login -->
        <div v-if="!isAuthenticated" class="max-w-sm mx-auto mt-20">
          <Card>
            <CardHeader class="text-center pb-2">
              <div class="w-16 h-16 rounded-2xl border border-border/60 mx-auto mb-4 flex items-center justify-center">
                <img src="/logo.svg" alt="MornURL" class="w-10 h-10" />
              </div>
              <CardTitle class="text-xl">访问验证</CardTitle>
              <CardDescription>输入管理员 Token 进入后台</CardDescription>
            </CardHeader>
            <CardContent class="space-y-4 pt-4">
              <div class="space-y-2">
                <Label for="token">Token</Label>
                <Input
                  id="token"
                  v-model="adminToken"
                  type="password"
                  placeholder="••••••••"
                  @keyup.enter="login"
                />
              </div>
              <div v-if="error" class="p-3 rounded-md border border-destructive/50 bg-destructive/10 text-destructive text-sm">
                {{ error }}
              </div>
              <Button @click="login" class="w-full">进入</Button>
            </CardContent>
          </Card>
        </div>

        <!-- Dashboard -->
        <template v-else>
          <div class="grid lg:grid-cols-3 gap-6">
            <!-- Create Panel -->
            <div class="lg:col-span-1">
              <Card class="sticky top-24">
                <CardHeader class="pb-3">
                  <div class="flex items-center gap-2">
                    <div class="w-8 h-8 rounded-lg border border-border/60 flex items-center justify-center">
                      <Wand2 class="w-4 h-4" />
                    </div>
                    <div>
                      <CardTitle class="text-base">创建短链接</CardTitle>
                      <CardDescription class="text-xs">生成新的短链接</CardDescription>
                    </div>
                  </div>
                </CardHeader>
                <CardContent class="space-y-4">
                  <div class="space-y-2">
                    <Label for="originalUrl">原始链接 *</Label>
                    <Input
                      id="originalUrl"
                      v-model="createForm.original_url"
                      placeholder="https://example.com"
                      type="url"
                    />
                  </div>

                  <div class="space-y-2">
                    <Label for="shortCode">自定义短码</Label>
                    <Input
                      id="shortCode"
                      v-model="createForm.short_code"
                      placeholder="可选"
                      class="lowercase"
                    />
                  </div>

                  <div class="space-y-2">
                    <Label for="expiresAt">过期时间</Label>
                    <Input
                      id="expiresAt"
                      v-model="createForm.expires_at"
                      type="datetime-local"
                    />
                  </div>

                  <div class="space-y-2">
                    <Label for="password">访问密码</Label>
                    <div class="relative">
                      <Lock class="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                      <Input
                        id="password"
                        v-model="createForm.password"
                        placeholder="可选"
                        type="password"
                        class="pl-10"
                      />
                    </div>
                  </div>

                  <div v-if="createError" class="p-3 rounded-md border border-destructive/50 bg-destructive/10 text-destructive text-sm">
                    {{ createError }}
                  </div>

                  <Button @click="createShortURL" :disabled="isCreating || !createForm.original_url" class="w-full">
                    <Zap v-if="!isCreating" class="w-4 h-4 mr-2" />
                    {{ isCreating ? '生成中...' : '生成短链接' }}
                  </Button>

                  <!-- Result -->
                  <div v-if="createdResult" class="p-4 rounded-lg border bg-muted/30 space-y-2">
                    <div class="flex items-center justify-between gap-2">
                      <code class="text-xs font-mono truncate flex-1">
                        {{ baseUrl }}/{{ createdResult.short_code }}
                      </code>
                      <Button @click="copyToClipboard(`${baseUrl}/${createdResult.short_code}`, -1)" size="sm" variant="outline" class="h-7">
                        <Check v-if="copiedId === -1" class="w-3 h-3 text-green-600" />
                        <Copy v-else class="w-3 h-3" />
                      </Button>
                    </div>
                    <div class="flex flex-wrap gap-1">
                      <Badge v-if="createdResult.has_password" variant="secondary" class="text-xs">
                        <Lock class="w-3 h-3 mr-0.5" /> 密码
                      </Badge>
                      <Badge v-if="createdResult.expires_at" variant="secondary" class="text-xs">
                        <Calendar class="w-3 h-3 mr-0.5" />
                        {{ new Date(createdResult.expires_at).toLocaleDateString('zh-CN') }}
                      </Badge>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>

            <!-- List Panel -->
            <div class="lg:col-span-2 space-y-6">
              <!-- Stats -->
              <div class="grid grid-cols-3 gap-4">
                <Card>
                  <CardContent class="pt-6">
                    <div class="flex items-center gap-3">
                      <div class="w-10 h-10 rounded-lg border border-border/60 flex items-center justify-center">
                        <Link class="w-4 h-4" />
                      </div>
                      <div>
                        <p class="text-xs text-muted-foreground">总链接</p>
                        <p class="text-xl font-bold">{{ shortURLs.length }}</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                <Card>
                  <CardContent class="pt-6">
                    <div class="flex items-center gap-3">
                      <div class="w-10 h-10 rounded-lg border border-border/60 flex items-center justify-center">
                        <BarChart3 class="w-4 h-4" />
                      </div>
                      <div>
                        <p class="text-xs text-muted-foreground">总点击</p>
                        <p class="text-xl font-bold">{{ totalClicks }}</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                <Card>
                  <CardContent class="pt-6">
                    <div class="flex items-center gap-3">
                      <div class="w-10 h-10 rounded-lg border border-border/60 flex items-center justify-center">
                        <Lock class="w-4 h-4" />
                      </div>
                      <div>
                        <p class="text-xs text-muted-foreground">密码保护</p>
                        <p class="text-xl font-bold">{{ shortURLs.filter(u => u.has_password).length }}</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>

              <!-- Table -->
              <Card>
                <CardHeader class="pb-3">
                  <div class="flex items-center justify-between">
                    <div class="flex items-center gap-2">
                      <div class="w-8 h-8 rounded-lg border border-border/60 flex items-center justify-center">
                        <Link class="w-4 h-4" />
                      </div>
                      <div>
                        <CardTitle class="text-base">链接列表</CardTitle>
                        <CardDescription class="text-xs">{{ shortURLs.length }} 条记录</CardDescription>
                      </div>
                    </div>
                  </div>
                </CardHeader>
                <CardContent class="p-0">
                  <div v-if="isLoading" class="text-center py-12 text-muted-foreground">
                    <div class="w-6 h-6 border-2 border-foreground border-t-transparent rounded-full animate-spin mx-auto mb-2" />
                    加载中...
                  </div>

                  <div v-else-if="shortURLs.length === 0" class="text-center py-12">
                    <div class="w-12 h-12 rounded-full border border-border/60 mx-auto mb-4 flex items-center justify-center">
                      <Link class="w-5 h-5 text-muted-foreground" />
                    </div>
                    <p class="text-muted-foreground text-sm">暂无短链接</p>
                    <p class="text-muted-foreground text-xs mt-1">在左侧创建你的第一个链接</p>
                  </div>

                  <div v-else class="overflow-x-auto">
                    <Table>
                      <TableHeader>
                        <TableRow class="bg-muted/30">
                          <TableHead class="w-32">短链接</TableHead>
                          <TableHead>原始链接</TableHead>
                          <TableHead class="w-20 text-center">点击</TableHead>
                          <TableHead class="w-20 text-center">状态</TableHead>
                          <TableHead class="w-28">过期</TableHead>
                          <TableHead class="w-20 text-right">操作</TableHead>
                        </TableRow>
                      </TableHeader>

                      <template v-for="url in shortURLs" :key="url.id">
                        <TableRow>
                          <TableCell>
                            <div class="flex items-center gap-1">
                              <code class="text-xs font-mono px-2 py-1 rounded border bg-muted/30">
                                {{ url.short_code }}
                              </code>
                              <Button @click="copyToClipboard(`${baseUrl}/${url.short_code}`, url.id)" size="icon" variant="ghost" class="h-6 w-6">
                                <Check v-if="copiedId === url.id" class="w-3 h-3 text-green-600" />
                                <Copy v-else class="w-3 h-3" />
                              </Button>
                            </div>
                          </TableCell>
                          <TableCell>
                            <div class="max-w-[180px] truncate text-muted-foreground text-xs">
                              {{ url.original_url }}
                            </div>
                          </TableCell>
                          <TableCell class="text-center">
                            <Badge variant="secondary" class="font-mono text-xs">{{ url.click_count }}</Badge>
                          </TableCell>
                          <TableCell class="text-center">
                            <div class="flex items-center justify-center gap-1">
                              <Badge v-if="url.is_disabled" variant="destructive" class="text-xs">禁</Badge>
                              <Badge v-else class="bg-green-100 text-green-800 text-xs">正常</Badge>
                              <Switch :checked="!url.is_disabled" @update:checked="toggleDisabled(url)" class="scale-50" />
                            </div>
                          </TableCell>
                          <TableCell>
                            <div v-if="url.expires_at" class="flex items-center gap-1 text-xs">
                              <Calendar class="w-3 h-3 text-muted-foreground" />
                              <span>{{ new Date(url.expires_at).toLocaleDateString('zh-CN') }}</span>
                            </div>
                            <Badge v-else variant="outline" class="text-xs">
                              <Zap class="w-2.5 h-2.5 mr-0.5" /> 永久
                            </Badge>
                          </TableCell>
                          <TableCell class="text-right">
                            <div class="flex justify-end gap-1">
                              <Dialog>
                                <DialogTrigger as-child>
                                  <Button @click="openEdit(url)" size="icon" variant="ghost" class="h-7 w-7">
                                    <Edit2 class="w-3.5 h-3.5" />
                                  </Button>
                                </DialogTrigger>
                                <DialogContent>
                                  <DialogHeader>
                                    <DialogTitle>编辑短链接</DialogTitle>
                                  </DialogHeader>
                                  <div class="space-y-4 py-4">
                                    <div class="space-y-2">
                                      <Label>原始链接</Label>
                                      <Input v-model="editForm.original_url" type="url" />
                                    </div>
                                    <div class="space-y-2">
                                      <Label>短码</Label>
                                      <Input v-model="editForm.short_code" />
                                    </div>
                                    <div class="space-y-2">
                                      <Label>新密码</Label>
                                      <Input v-model="editForm.password" type="password" placeholder="留空保持不变" />
                                    </div>
                                    <div class="space-y-2">
                                      <Label>过期时间</Label>
                                      <Input v-model="editForm.expires_at" type="datetime-local" />
                                    </div>
                                    <div class="flex items-center gap-2 p-3 rounded-md border bg-muted/30">
                                      <Switch id="edit-disabled" v-model:checked="editForm.is_disabled" />
                                      <Label for="edit-disabled" class="text-sm">禁用此链接</Label>
                                    </div>
                                  </div>
                                  <DialogFooter>
                                    <Button variant="outline" @click="editingId = null">取消</Button>
                                    <Button @click="saveEdit">保存</Button>
                                  </DialogFooter>
                                </DialogContent>
                              </Dialog>

                              <Button @click="deleteShortURL(url.id)" size="icon" variant="ghost" class="h-7 w-7 text-destructive">
                                <Trash2 class="w-3.5 h-3.5" />
                              </Button>
                            </div>
                          </TableCell>
                        </TableRow>
                      </template>
                    </Table>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </template>
      </div>
    </div>
  </div>
</template>
