const url = 'https://dekhamykyta.wuaze.com/pr9/index.php';

const students = {
    data: function () {
        return {
            list: [],
            groups: [],
            editId: null,
            editForm: { name: '', group_id: '' },
            errorMsg: '',
            sucMsg: ''
        };
    },
    mounted: function () {
        this.$parent.title = 'Студенти';
        this.$parent.formData = { name: '', group_id: '' };
        this.load();
    },
    methods: {
        load: function () {
            var self = this;
            axios.get(url + '/students/getData?t=' + Date.now()).then(function (response) {
                var data = typeof response.data === 'string' ? JSON.parse(response.data) : response.data;
                if (data && Array.isArray(data.students)) {
                    self.list = data.students;
                    self.groups = data.groups || [];
                }
            }).catch(function (error) {
                self.errorMsg = 'Помилка завантаження.';
                console.log('errors : ', error);
            });
        },
        submit: function () {
            var self = this;
            if (!self.$parent.required(self.$parent.formData, ['name', 'group_id'])) {
                self.errorMsg = 'Заповніть усі поля!';
                return;
            }
            self.errorMsg = '';
            var formData = self.$parent.toFormData(self.$parent.formData);
            axios.post(url + '/students/add', formData).then(function (response) {
                if (response.data && response.data.error) {
                    self.sucMsg = '';
                    self.errorMsg = response.data.error;
                } else {
                    self.sucMsg = 'Студента додано';
                    self.$parent.formData = { name: '', group_id: '' };
                    self.load();
                }
            });
        },
        startEdit: function (s) {
            this.editId = s.id;
            this.editForm = { name: s.name, group_id: s.group_id };
        },
        saveEdit: function (id) {
            var self = this;
            if (!self.editForm.name.trim() || !self.editForm.group_id) return;
            var formData = self.$parent.toFormData({
                update: id,
                name: self.editForm.name,
                group_id: self.editForm.group_id
            });
            axios.post(url + '/students/actions', formData).then(function () {
                self.editId = null;
                self.sucMsg = 'Дані оновлено';
                self.load();
            });
        },
        remove: function (id) {
            var self = this;
            if (!confirm('Видалити студента?')) return;
            axios.post(url + '/students/actions', self.$parent.toFormData({ delete: id })).then(function () {
                self.load();
            });
        }
    },
    template: `
        <div class="wrapper page-students">
            <div class="card">
                <h2>Список студентів</h2>
                <form @submit.prevent="submit()">
                    <div class="controls">
                        <div class="row">
                            <label>Додати студента</label>
                            <div class="inline">
                                <input type="text" placeholder="ПІБ студента" v-model="$parent.formData.name" />
                                <select v-model="$parent.formData.group_id">
                                    <option value="">Оберіть групу</option>
                                    <option v-for="g in groups" :key="g.id" :value="g.id">{{g.name}}</option>
                                </select>
                                <button type="submit" class="btn btn-primary">Додати</button>
                            </div>
                        </div>
                    </div>
                    <div class="alert-danger" v-if="errorMsg">{{errorMsg}}</div>
                    <div class="alert-success" v-if="sucMsg">{{sucMsg}}</div>
                </form>

                <table class="data-table">
                    <thead>
                        <tr><th>ID</th><th>ПІБ</th><th>Група</th><th>Дії</th></tr>
                    </thead>
                    <tbody>
                        <tr v-for="s in list" :key="s.id">
                            <td>{{s.id}}</td>
                            <td>
                                <input v-if="editId === s.id" type="text" class="edit-input" v-model="editForm.name" />
                                <span v-else>{{s.name}}</span>
                            </td>
                            <td>
                                <select v-if="editId === s.id" class="edit-input" v-model="editForm.group_id">
                                    <option v-for="g in groups" :key="g.id" :value="g.id">{{g.name}}</option>
                                </select>
                                <span v-else>{{s.group || s.group_id}}</span>
                            </td>
                            <td class="actions-cell">
                                <template v-if="editId === s.id">
                                    <button class="btn btn-success btn-sm" @click="saveEdit(s.id)">Зберегти</button>
                                    <button class="btn btn-secondary btn-sm" @click="editId = null">Скасувати</button>
                                </template>
                                <template v-else>
                                    <button class="btn btn-success btn-sm" @click="startEdit(s)">Оновити</button>
                                    <button class="btn btn-danger btn-sm" @click="remove(s.id)">Видалити</button>
                                </template>
                            </td>
                        </tr>
                        <tr v-if="!list.length"><td colspan="4" class="center muted">Записів поки немає</td></tr>
                    </tbody>
                </table>
            </div>
        </div>
    `
};

const subjects = {
    data: function () {
        return {
            list: [],
            editId: null,
            editName: '',
            errorMsg: '',
            sucMsg: ''
        };
    },
    mounted: function () {
        this.$parent.title = 'Предмети';
        this.$parent.formData = { name: '' };
        this.load();
    },
    methods: {
        load: function () {
            var self = this;
            axios.get(url + '/subjects/getData?t=' + Date.now()).then(function (response) {
                var data = typeof response.data === 'string' ? JSON.parse(response.data) : response.data;
                if (Array.isArray(data)) self.list = data;
            }).catch(function (error) {
                self.errorMsg = 'Помилка завантаження.';
                console.log('errors : ', error);
            });
        },
        submit: function () {
            var self = this;
            if (!self.$parent.required(self.$parent.formData, ['name'])) {
                self.errorMsg = 'Заповніть назву предмету!';
                return;
            }
            self.errorMsg = '';
            axios.post(url + '/subjects/add', self.$parent.toFormData(self.$parent.formData)).then(function (response) {
                if (response.data && response.data.error) {
                    self.sucMsg = '';
                    self.errorMsg = response.data.error;
                } else {
                    self.sucMsg = 'Предмет додано';
                    self.$parent.formData = { name: '' };
                    self.load();
                }
            });
        },
        startEdit: function (subj) {
            this.editId = subj.id;
            this.editName = subj.name;
        },
        saveEdit: function (id) {
            var self = this;
            if (!self.editName.trim()) return;
            var data = { update: id };
            data['name[' + id + ']'] = self.editName;
            axios.post(url + '/subjects/actions', self.$parent.toFormData(data)).then(function () {
                self.editId = null;
                self.sucMsg = 'Предмет оновлено';
                self.load();
            });
        },
        remove: function (id) {
            var self = this;
            if (!confirm('Видалити предмет?')) return;
            axios.post(url + '/subjects/actions', self.$parent.toFormData({ delete: id })).then(function () {
                self.load();
            });
        }
    },
    template: `
        <div class="wrapper page-subjects">
            <div class="card">
                <h2>Навчальні предмети</h2>
                <form @submit.prevent="submit()">
                    <div class="controls">
                        <div class="row">
                            <label>Додати предмет</label>
                            <div class="inline">
                                <input type="text" placeholder="Назва предмету" v-model="$parent.formData.name" />
                                <button type="submit" class="btn btn-primary">Додати</button>
                            </div>
                        </div>
                    </div>
                    <div class="alert-danger" v-if="errorMsg">{{errorMsg}}</div>
                    <div class="alert-success" v-if="sucMsg">{{sucMsg}}</div>
                </form>

                <table class="data-table">
                    <thead>
                        <tr><th>ID</th><th>Назва предмету</th><th>Дії</th></tr>
                    </thead>
                    <tbody>
                        <tr v-for="subj in list" :key="subj.id">
                            <td>{{subj.id}}</td>
                            <td>
                                <input v-if="editId === subj.id" type="text" class="edit-input" v-model="editName" />
                                <span v-else>{{subj.name}}</span>
                            </td>
                            <td class="actions-cell">
                                <template v-if="editId === subj.id">
                                    <button class="btn btn-success btn-sm" @click="saveEdit(subj.id)">Зберегти</button>
                                    <button class="btn btn-secondary btn-sm" @click="editId = null">Скасувати</button>
                                </template>
                                <template v-else>
                                    <button class="btn btn-success btn-sm" @click="startEdit(subj)">Оновити</button>
                                    <button class="btn btn-danger btn-sm" @click="remove(subj.id)">Видалити</button>
                                </template>
                            </td>
                        </tr>
                        <tr v-if="!list.length"><td colspan="3" class="center muted">Предметів поки немає</td></tr>
                    </tbody>
                </table>
            </div>
        </div>
    `
};

const grades = {
    data: function () {
        return {
            list: [],
            students: [],
            subjects: [],
            editId: null,
            editForm: { student_id: '', subject_id: '', mark: '' },
            errorMsg: '',
            sucMsg: ''
        };
    },
    mounted: function () {
        this.$parent.title = 'Успішність';
        this.$parent.formData = { student_id: '', subject_id: '', mark: '' };
        this.load();
    },
    methods: {
        load: function () {
            var self = this;
            axios.get(url + '/uspishnist/getData?t=' + Date.now()).then(function (response) {
                var data = typeof response.data === 'string' ? JSON.parse(response.data) : response.data;
                if (data && Array.isArray(data.records)) {
                    self.list = data.records;
                    self.students = data.students || [];
                    self.subjects = data.subjects || [];
                }
            }).catch(function (error) {
                self.errorMsg = 'Помилка завантаження.';
                console.log('errors : ', error);
            });
        },
        submit: function () {
            var self = this;
            if (!self.$parent.required(self.$parent.formData, ['student_id', 'subject_id', 'mark'])) {
                self.errorMsg = 'Заповніть усі поля!';
                return;
            }
            self.errorMsg = '';
            axios.post(url + '/uspishnist/add', self.$parent.toFormData(self.$parent.formData)).then(function (response) {
                if (response.data && response.data.error) {
                    self.sucMsg = '';
                    self.errorMsg = response.data.error;
                } else {
                    self.sucMsg = 'Оцінку додано';
                    self.$parent.formData = { student_id: '', subject_id: '', mark: '' };
                    self.load();
                }
            });
        },
        startEdit: function (g) {
            this.editId = g.id;
            this.editForm = { student_id: g.student_id, subject_id: g.subject_id, mark: g.mark };
        },
        saveEdit: function (id) {
            var self = this;
            if (!self.editForm.student_id || !self.editForm.subject_id || self.editForm.mark === '') return;
            var data = { update: id };
            data['student_id[' + id + ']'] = self.editForm.student_id;
            data['subject_id[' + id + ']'] = self.editForm.subject_id;
            data['mark[' + id + ']'] = self.editForm.mark;
            axios.post(url + '/uspishnist/actions', self.$parent.toFormData(data)).then(function () {
                self.editId = null;
                self.sucMsg = 'Оцінку оновлено';
                self.load();
            });
        },
        remove: function (id) {
            var self = this;
            if (!confirm('Видалити оцінку?')) return;
            axios.post(url + '/uspishnist/actions', self.$parent.toFormData({ delete: id })).then(function () {
                self.load();
            });
        },
        getStudentName: function (id) {
            var s = this.students.find(function (i) { return i.id == id; });
            return s ? s.name : id;
        },
        getSubjectName: function (id) {
            var subj = this.subjects.find(function (i) { return i.id == id; });
            return subj ? subj.name : id;
        }
    },
    template: `
        <div class="wrapper page-grades">
            <div class="card">
                <h2>Журнал успішності (0–100 балів)</h2>
                <form @submit.prevent="submit()">
                    <div class="controls">
                        <div class="row">
                            <label>Поставити оцінку</label>
                            <div class="inline">
                                <select v-model="$parent.formData.student_id">
                                    <option value="">Оберіть студента</option>
                                    <option v-for="s in students" :key="s.id" :value="s.id">{{s.name}}</option>
                                </select>
                                <select v-model="$parent.formData.subject_id">
                                    <option value="">Оберіть предмет</option>
                                    <option v-for="subj in subjects" :key="subj.id" :value="subj.id">{{subj.name}}</option>
                                </select>
                                <input type="number" placeholder="Бал (0-100)" min="0" max="100" v-model="$parent.formData.mark" />
                                <button type="submit" class="btn btn-primary">Поставити</button>
                            </div>
                        </div>
                    </div>
                    <div class="alert-danger" v-if="errorMsg">{{errorMsg}}</div>
                    <div class="alert-success" v-if="sucMsg">{{sucMsg}}</div>
                </form>

                <table class="data-table">
                    <thead>
                        <tr><th>ID</th><th>Студент</th><th>Предмет</th><th>Бал</th><th>Дії</th></tr>
                    </thead>
                    <tbody>
                        <tr v-for="g in list" :key="g.id">
                            <td>{{g.id}}</td>
                            <td>
                                <select v-if="editId === g.id" class="edit-input" v-model="editForm.student_id">
                                    <option v-for="s in students" :key="s.id" :value="s.id">{{s.name}}</option>
                                </select>
                                <span v-else>{{g.student_name || getStudentName(g.student_id)}}</span>
                            </td>
                            <td>
                                <select v-if="editId === g.id" class="edit-input" v-model="editForm.subject_id">
                                    <option v-for="subj in subjects" :key="subj.id" :value="subj.id">{{subj.name}}</option>
                                </select>
                                <span v-else>{{g.subject_name || getSubjectName(g.subject_id)}}</span>
                            </td>
                            <td>
                                <input v-if="editId === g.id" type="number" class="edit-input" min="0" max="100" v-model="editForm.mark" style="width:80px;" />
                                <span v-else class="badge">{{g.mark}} / 100</span>
                            </td>
                            <td class="actions-cell">
                                <template v-if="editId === g.id">
                                    <button class="btn btn-success btn-sm" @click="saveEdit(g.id)">Зберегти</button>
                                    <button class="btn btn-secondary btn-sm" @click="editId = null">Скасувати</button>
                                </template>
                                <template v-else>
                                    <button class="btn btn-success btn-sm" @click="startEdit(g)">Оновити</button>
                                    <button class="btn btn-danger btn-sm" @click="remove(g.id)">Видалити</button>
                                </template>
                            </td>
                        </tr>
                        <tr v-if="!list.length"><td colspan="5" class="center muted">Оцінок поки немає</td></tr>
                    </tbody>
                </table>
            </div>
        </div>
    `
};

const app = new Vue({
    router: new VueRouter({
        routes: [
            { path: '/students', name: 'Студенти', component: students },
            { path: '/subjects', name: 'Предмети', component: subjects },
            { path: '/grades', name: 'Успішність', component: grades }
        ]
    }),
    el: '.wr',
    data: {
        title: '',
        formData: { name: '', group_id: '', student_id: '', subject_id: '', mark: '' }
    },
    mounted: function () {
        if (window.localStorage.getItem('page')) this.page(window.localStorage.getItem('page'));
        else this.page('/students');
    },
    methods: {
        page: function (path) {
            if (!path) return;
            window.localStorage.setItem('page', path);
            if (this.$route.path !== path) this.$router.replace(path).catch(function () {});
        },
        toFormData: function (obj) {
            var formData = new FormData();
            for (var key in obj) {
                if (obj.hasOwnProperty(key)) formData.append(key, obj[key]);
            }
            return formData;
        },
        required: function (obj, fields) {
            for (var i = 0; i < fields.length; i++) {
                if (obj[fields[i]] === undefined || obj[fields[i]] === null || String(obj[fields[i]]).trim() === '') return false;
            }
            return true;
        }
    }
});