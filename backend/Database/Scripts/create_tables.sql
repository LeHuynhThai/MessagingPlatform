IF DB_ID('Messaging') IS NULL
BEGIN
    CREATE DATABASE [Messaging];
END

USE [Messaging];

SET XACT_ABORT ON;
BEGIN TRANSACTION;

IF NOT EXISTS (SELECT 1 FROM sys.schemas WHERE name = 'messaging')
BEGIN
    EXEC('CREATE SCHEMA messaging');
END

IF OBJECT_ID('messaging.Users', 'U') IS NULL
BEGIN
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

IF OBJECT_ID('messaging.Messages', 'U') IS NULL
BEGIN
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

IF OBJECT_ID('messaging.Groups', 'U') IS NULL
BEGIN
    CREATE TABLE messaging.Groups
    (
        Id INT IDENTITY(1,1) NOT NULL PRIMARY KEY,
        Name NVARCHAR(200) NOT NULL,
        CreatedAt DATETIME2(3) NOT NULL CONSTRAINT DF_Groups_CreatedAt DEFAULT SYSUTCDATETIME()
    );

    CREATE INDEX IX_Groups_CreatedAt ON messaging.Groups(CreatedAt);
END

IF OBJECT_ID('messaging.GroupMembers', 'U') IS NULL
BEGIN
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
