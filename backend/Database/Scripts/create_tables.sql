-- create_tables.sql
-- Purpose: Create the `messaging` schema and the core tables for the
-- messaging application (Users and Messages). This file is safe to run
-- idempotently: it checks for the existence of schema/tables before
-- creating them.
--
-- Usage (dev):
--   sqlcmd -S localhost,1433 -U sa -P "Your_password123" -i create_tables.sql
--
-- For production: include this script in your migration pipeline (DbUp/Flyway).
 
-- ====================================================================
-- 0) Ensure target database exists and switch to it
--    Rationale: Create the database if missing and make sure subsequent
--    statements run in the correct database context.
-- ====================================================================
-- Create database if it does not already exist
IF DB_ID('Messaging') IS NULL
BEGIN
    PRINT 'Creating database Messaging';
    CREATE DATABASE [Messaging];
END

-- Switch context to the Messaging database
USE [Messaging];

SET XACT_ABORT ON; -- ensure the transaction is rolled back on error
BEGIN TRANSACTION;

-- ====================================================================
-- 1) Create schema 'messaging' if it does not exist
--    Rationale: Keep application objects isolated in their own schema.
-- ====================================================================
IF NOT EXISTS (SELECT 1 FROM sys.schemas WHERE name = 'messaging')
BEGIN
    PRINT 'Creating schema messaging';
    EXEC('CREATE SCHEMA messaging');
END

-- ====================================================================
-- 2) Create table: messaging.Users
--    Columns:
--      - Id: surrogate primary key (INT IDENTITY)
--      - Username: login name (unique)
--      - Email: optional, indexed/unique (NULL allowed)
--      - PasswordHash: store salted+hashed password (use bcrypt)
--      - DisplayName: optional friendly name
--      - CreatedAt: UTC timestamp defaulted at insert
--    Rationale: keep user identity minimal and index CreatedAt for audits
-- ====================================================================
IF OBJECT_ID('messaging.Users', 'U') IS NULL
BEGIN
    PRINT 'Creating table messaging.Users';
    CREATE TABLE messaging.Users
    (
        Id INT IDENTITY(1,1) NOT NULL PRIMARY KEY,
        Username NVARCHAR(100) NOT NULL,
        Email NVARCHAR(256) NULL,
        PasswordHash NVARCHAR(200) NOT NULL,
        DisplayName NVARCHAR(200) NULL,
        CreatedAt DATETIME2(3) NOT NULL CONSTRAINT DF_Users_CreatedAt DEFAULT SYSUTCDATETIME(),
        CONSTRAINT UQ_Users_Username UNIQUE NONCLUSTERED (Username),
        CONSTRAINT UQ_Users_Email UNIQUE NONCLUSTERED (Email)
    );

    -- Index for queries ordered/filtered by creation time
    CREATE INDEX IX_Users_CreatedAt ON messaging.Users(CreatedAt);
END

-- ====================================================================
-- 3) Create table: messaging.Messages
--    Columns:
--      - Id: big identity for large volumes
--      - SenderId / ReceiverId: FK to Users.Id
--      - Content: message body (use NVARCHAR(MAX) for text + JSON)
--      - IsRead: simple flag
--      - CreatedAt: UTC timestamp default
--    Rationale: optimize for querying recent messages by sender/receiver
-- ====================================================================
IF OBJECT_ID('messaging.Messages', 'U') IS NULL
BEGIN
    PRINT 'Creating table messaging.Messages';
    CREATE TABLE messaging.Messages
    (
        Id BIGINT IDENTITY(1,1) NOT NULL PRIMARY KEY,
        SenderId INT NOT NULL,
        ReceiverId INT NULL,
        Content NVARCHAR(MAX) NOT NULL,
        IsRead BIT NOT NULL CONSTRAINT DF_Messages_IsRead DEFAULT (0),
        CreatedAt DATETIME2(3) NOT NULL CONSTRAINT DF_Messages_CreatedAt DEFAULT SYSUTCDATETIME()
    );

    -- Add foreign key constraints to maintain referential integrity
    ALTER TABLE messaging.Messages
        ADD CONSTRAINT FK_Messages_Sender FOREIGN KEY (SenderId) REFERENCES messaging.Users(Id) ON DELETE NO ACTION;

    ALTER TABLE messaging.Messages
        ADD CONSTRAINT FK_Messages_Receiver FOREIGN KEY (ReceiverId) REFERENCES messaging.Users(Id) ON DELETE NO ACTION;

    -- Indexes for common access patterns: recent messages per sender/receiver
    CREATE INDEX IX_Messages_SenderId_CreatedAt ON messaging.Messages(SenderId, CreatedAt);
    CREATE INDEX IX_Messages_ReceiverId_CreatedAt ON messaging.Messages(ReceiverId, CreatedAt);
END

-- ====================================================================
-- 4) Create group-related tables
--    Tables: Groups, GroupMembers, GroupMessages, GroupMessageReads
--    Purpose: support multi-user group chats with membership, messages,
--             and per-message read receipts.
-- ====================================================================

IF OBJECT_ID('messaging.Groups', 'U') IS NULL
BEGIN
    PRINT 'Creating table messaging.Groups';
    CREATE TABLE messaging.Groups
    (
        Id INT IDENTITY(1,1) NOT NULL PRIMARY KEY,
        Name NVARCHAR(200) NOT NULL,
        CreatedAt DATETIME2(3) NOT NULL CONSTRAINT DF_Groups_CreatedAt DEFAULT SYSUTCDATETIME()
    );

    ALTER TABLE messaging.Groups
        ADD CONSTRAINT FK_Groups_CreatedBy FOREIGN KEY (CreatedBy) REFERENCES messaging.Users(Id) ON DELETE NO ACTION;

    CREATE INDEX IX_Groups_CreatedAt ON messaging.Groups(CreatedAt);
END

IF OBJECT_ID('messaging.GroupMembers', 'U') IS NULL
BEGIN
    PRINT 'Creating table messaging.GroupMembers';
    CREATE TABLE messaging.GroupMembers
    (
        Id INT IDENTITY(1,1) NOT NULL PRIMARY KEY,
        GroupId INT NOT NULL,
        UserId INT NOT NULL
    );

    ALTER TABLE messaging.GroupMembers
        ADD CONSTRAINT FK_GroupMembers_Group FOREIGN KEY (GroupId) REFERENCES messaging.Groups(Id) ON DELETE CASCADE;

    ALTER TABLE messaging.GroupMembers
        ADD CONSTRAINT FK_GroupMembers_User FOREIGN KEY (UserId) REFERENCES messaging.Users(Id) ON DELETE CASCADE;

    CREATE UNIQUE INDEX UQ_GroupMembers_Group_User ON messaging.GroupMembers(GroupId, UserId);
    CREATE INDEX IX_GroupMembers_UserId ON messaging.GroupMembers(UserId);
END

IF OBJECT_ID('messaging.GroupMessages', 'U') IS NULL
BEGIN
    PRINT 'Creating table messaging.GroupMessages';
    CREATE TABLE messaging.GroupMessages
    (
        Id BIGINT IDENTITY(1,1) NOT NULL PRIMARY KEY,
        GroupId INT NOT NULL,
        SenderId INT NOT NULL,
        ReplyToMessageId BIGINT NULL,
        Content NVARCHAR(MAX) NOT NULL,
        Metadata NVARCHAR(MAX) NULL,
        IsDeleted BIT NOT NULL CONSTRAINT DF_GroupMessages_IsDeleted DEFAULT (0),
        CreatedAt DATETIME2(3) NOT NULL CONSTRAINT DF_GroupMessages_CreatedAt DEFAULT SYSUTCDATETIME()
    );

    ALTER TABLE messaging.GroupMessages
        ADD CONSTRAINT FK_GroupMessages_Group FOREIGN KEY (GroupId) REFERENCES messaging.Groups(Id) ON DELETE CASCADE;

    ALTER TABLE messaging.GroupMessages
        ADD CONSTRAINT FK_GroupMessages_Sender FOREIGN KEY (SenderId) REFERENCES messaging.Users(Id) ON DELETE NO ACTION;

    ALTER TABLE messaging.GroupMessages
        ADD CONSTRAINT FK_GroupMessages_ReplyTo FOREIGN KEY (ReplyToMessageId) REFERENCES messaging.GroupMessages(Id) ON DELETE NO ACTION;

    CREATE INDEX IX_GroupMessages_GroupId_CreatedAt ON messaging.GroupMessages(GroupId, CreatedAt);
END

IF OBJECT_ID('messaging.GroupMessageReads', 'U') IS NULL
BEGIN
    PRINT 'Creating table messaging.GroupMessageReads';
    CREATE TABLE messaging.GroupMessageReads
    (
        GroupMessageId BIGINT NOT NULL,
        UserId INT NOT NULL,
        ReadAt DATETIME2(3) NOT NULL,
        CONSTRAINT PK_GroupMessageReads PRIMARY KEY (GroupMessageId, UserId)
    );

    ALTER TABLE messaging.GroupMessageReads
        ADD CONSTRAINT FK_GroupMessageReads_Message FOREIGN KEY (GroupMessageId) REFERENCES messaging.GroupMessages(Id) ON DELETE CASCADE;

    ALTER TABLE messaging.GroupMessageReads
        ADD CONSTRAINT FK_GroupMessageReads_User FOREIGN KEY (UserId) REFERENCES messaging.Users(Id) ON DELETE CASCADE;

    CREATE INDEX IX_GroupMessageReads_UserId ON messaging.GroupMessageReads(UserId);
END

COMMIT;

-- End of create_tables.sql
