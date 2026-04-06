# API Server 빌드 가이드

## 필수 요구사항

- Node.js v21.2.0 이상
- MySQL 서버

## 환경 설정

1. 프로젝트 루트에 다음 환경 변수 파일들을 생성하세요:

- `.env` : 기본 환경 설정
- `.env.development` : 개발 환경 설정
- `.env.production` : 운영 환경 설정
- `.env.local` : 로컬 환경 설정

각 환경 변수 파일에 다음 내용을 포함해야 합니다:

## DB 설정

DB_HOST=localhost
DB_PORT=3306
DB_USER=your_db_user
DB_PASSWORD=your_db_password
DB_DATABASE=your_db_name

## AWS 설정

AWS_ACCESS_KEY_ID=your_access_key_id
AWS_SECRET_ACCESS_KEY=your_secret_access_key
AWS_REGION=your_region
AWS_S3_BUCKET=your_s3_bucket_name

## 포트

PORT=3000

## 설치 및 실행

1. 프로젝트 루트에서 다음 명령어를 실행하여 필요한 패키지를 설치하세요:

```bash
npm install
```

2. 개발 서버를 실행하려면 다음 명령어를 실행하세요:

- 기본 모드:

```bash
npm run dev
```

- 로컬 모드:

```bash
npm run local
```

- 운영 모드:

```bash
npm run dev:production
```

# mssql 서버

## docker로 띄우기

### 1. Docker Desktop 설치

- [Docker Desktop 다운로드](https://www.docker.com/products/docker-desktop/)
- Windows 10/11에서 WSL2 백엔드 사용 권장

### 2. MSSQL 컨테이너 실행

```bash
# MSSQL 2022 (최신 버전)
docker run -e "ACCEPT_EULA=Y" -e "MSSQL_SA_PASSWORD=MyPass@12345" -p 1433:1433 --name sqlserver --hostname sqlserver -d mcr.microsoft.com/mssql/server:2022-latest

# MSSQL 2019 (안정 버전)
docker run -e "ACCEPT_EULA=Y" -e "MSSQL_SA_PASSWORD=MyPass@12345" -p 1433:1433 --name sqlserver2019 --hostname sqlserver2019 -d mcr.microsoft.com/mssql/server:2019-latest
```

### 3. 컨테이너 관리

```bash
# 실행 중인 컨테이너 확인
docker ps

# 컨테이너 로그 확인
docker logs sqlserver

# 컨테이너 중지
docker stop sqlserver

# 컨테이너 시작
docker start sqlserver

# 컨테이너 삭제
docker rm sqlserver
```

### 4. 데이터베이스 연결 테스트

```bash
# Azure Data Studio 또는 SSMS로 연결
# 서버: localhost,1433
# 사용자명: sa
# 비밀번호: MyPass@12345
```

### 5. 환경 변수 설정

```env
# .env 파일
DB_DEV_SERVER=localhost
DB_DEV_PORT=1433
DB_DEV_DATEBASE=LostArkDB
DB_DEV_USERNAME=sa
DB_DEV_PASSOWRD=MyPass@12345
```

### 6. 데이터베이스 생성

```sql
-- Azure Data Studio에서 실행
CREATE DATABASE LostArkDB;
GO

USE LostArkDB;
GO

-- 사용자 테이블 생성 예시
CREATE TABLE users (
    id INT IDENTITY(1,1) PRIMARY KEY,
    login_id NVARCHAR(50) NOT NULL UNIQUE,
    password NVARCHAR(255) NOT NULL,
    name NVARCHAR(100) NOT NULL,
    created_at DATETIME2 DEFAULT GETDATE()
);
GO
```

### 7. 트러블슈팅

```bash
# 포트 충돌 시 다른 포트 사용
docker run -e "ACCEPT_EULA=Y" -e "MSSQL_SA_PASSWORD=MyPass@12345" -p 1434:1433 --name sqlserver -d mcr.microsoft.com/mssql/server:2022-latest

# 컨테이너 재시작
docker restart sqlserver

# 볼륨 마운트로 데이터 영구 저장
docker run -e "ACCEPT_EULA=Y" -e "MSSQL_SA_PASSWORD=MyPass@12345" -p 1433:1433 -v sqlserver_data:/var/opt/mssql --name sqlserver -d mcr.microsoft.com/mssql/server:2022-latest
```

## SQL Server Express 설치 (대안)

### 1. SQL Server Express 다운로드

- [Microsoft SQL Server Express](https://www.microsoft.com/ko-kr/sql-server/sql-server-downloads)
- Express 버전 선택 (무료)

### 2. 설치 옵션

- **기본 설치** 선택
- **인스턴스 이름**: SQLEXPRESS
- **인증 모드**: 혼합 모드 (SQL Server 및 Windows 인증)
- **sa 계정 비밀번호** 설정

### 3. 서비스 확인

```bash
# Windows 서비스에서 확인
services.msc
# "SQL Server (SQLEXPRESS)" 서비스 실행 중인지 확인
```

### 4. 연결 문자열

```env
# SQL Server Express인 경우
DB_DEV_SERVER=localhost\\SQLEXPRESS
DB_DEV_PORT=1433
DB_DEV_DATEBASE=LostArkDB
DB_DEV_USERNAME=sa
DB_DEV_PASSOWRD=MyPass@12345
```
