<!DOCTYPE html>
<html lang="uk">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Практична робота №10 — Vue Router SPA</title>
    <link rel="stylesheet" href="style.css">
    <script src="vue.js"></script>
    <script src="axios.min.js"></script>
    <script src="vue-router.js"></script>
</head>
<body>
    <div class="wr">
        <header class="navbar">
            <div class="logo">College<span>API</span></div>
            <nav class="menu">
                <a href="#/students" @click.prevent="page('/students')" :class="{ active: $route.path == '/students' }">Студенти</a>
                <a href="#/subjects" @click.prevent="page('/subjects')" :class="{ active: $route.path == '/subjects' }">Предмети</a>
                <a href="#/grades" @click.prevent="page('/grades')" :class="{ active: $route.path == '/grades' }">Успішність</a>
            </nav>
        </header>

        <main class="container">
            <router-view></router-view>
        </main>
    </div>

    <script src="app.js"></script>
</body>
</html>