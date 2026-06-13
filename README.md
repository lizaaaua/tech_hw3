# Домашнее задание 3: Docker и Bash

Проект генерирует CSV-файл с данными о товарах и строит HTML-отчёт по этим данным.

## Структура

- `generator/` - генератор `data.csv` на Python.
- `reporter/` - анализатор CSV и генератор `report.html` на Node.js.
- `data/` - общая папка с данными на хосте.
- `local_data/` - папка для локальной проверки генератора.
- `run.sh` - основной скрипт запуска.

## Как запустить

Сначала дать права на запуск:

```bash
chmod +x run.sh
```

Собрать и запустить генератор:

```bash
./run.sh build_generator
./run.sh run_generator
```

После этого появится файл:

```text
data/data.csv
```

Собрать и запустить аналитик:

```bash
./run.sh build_reporter
./run.sh run_reporter
```

После этого появится файл:

```text
data/report.html
```

## Остальные команды

```bash
./run.sh create_local_data
./run.sh structure
./run.sh clear_data
./run.sh inside_generator
./run.sh inside_reporter
```

## HTML-отчёт в Codespaces

Чтобы открыть отчёт через браузер:

```bash
./run.sh report_server
```

Команда запускает контейнер `nginx` и пробрасывает порт `8080`.
В GitHub Codespaces нужно открыть вкладку `Ports`, найти порт `8080` и открыть его в браузере.

Отчёт будет доступен по адресу:

```text
/report.html
```

Цепочка такая: браузер открывает порт Codespaces, порт ведёт в Docker-контейнер с `nginx`, а `nginx` показывает файл `report.html` из локальной папки `data/`.
