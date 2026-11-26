-- CreateTable
CREATE TABLE `users` (
    `id` CHAR(36) NOT NULL,
    `email` VARCHAR(255) NOT NULL,
    `password_hash` VARCHAR(255) NOT NULL,
    `display_name` VARCHAR(100) NOT NULL,
    `role` ENUM('USER', 'ADMIN') NOT NULL DEFAULT 'USER',
    `created_at` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
    `updated_at` DATETIME(3) NOT NULL,

    UNIQUE INDEX `users_email_key`(`email`),
    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `review_tasks` (
    `id` CHAR(36) NOT NULL,
    `user_id` CHAR(36) NOT NULL,
    `pr_url` VARCHAR(2048) NOT NULL,
    `repository_owner` VARCHAR(100) NOT NULL,
    `repository_name` VARCHAR(100) NOT NULL,
    `pull_request_number` INTEGER NOT NULL,
    `title` VARCHAR(500) NULL,
    `status` ENUM('PENDING', 'QUEUED', 'RUNNING', 'SUCCEEDED', 'FAILED', 'CANCELLED') NOT NULL DEFAULT 'PENDING',
    `current_run_id` CHAR(36) NULL,
    `failure_reason` TEXT NULL,
    `cancel_requested_at` DATETIME(3) NULL,
    `created_at` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
    `updated_at` DATETIME(3) NOT NULL,
    `completed_at` DATETIME(3) NULL,

    INDEX `review_tasks_user_id_created_at_idx`(`user_id`, `created_at`),
    INDEX `review_tasks_status_created_at_idx`(`status`, `created_at`),
    INDEX `review_tasks_repository_owner_repository_name_pull_request_n_idx`(`repository_owner`, `repository_name`, `pull_request_number`),
    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `agent_runs` (
    `id` CHAR(36) NOT NULL,
    `review_task_id` CHAR(36) NOT NULL,
    `attempt` INTEGER NOT NULL DEFAULT 1,
    `status` ENUM('PENDING', 'RUNNING', 'SUCCEEDED', 'FAILED', 'CANCELLED', 'TIMED_OUT') NOT NULL DEFAULT 'PENDING',
    `current_step` INTEGER NOT NULL DEFAULT 0,
    `max_steps` INTEGER NOT NULL DEFAULT 12,
    `token_budget` INTEGER NOT NULL DEFAULT 50000,
    `tokens_used` INTEGER NOT NULL DEFAULT 0,
    `estimated_cost` DECIMAL(12, 6) NOT NULL DEFAULT 0,
    `checkpoint` JSON NULL,
    `error_code` VARCHAR(100) NULL,
    `error_message` TEXT NULL,
    `started_at` DATETIME(3) NULL,
    `finished_at` DATETIME(3) NULL,
    `created_at` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
    `updated_at` DATETIME(3) NOT NULL,

    INDEX `agent_runs_review_task_id_status_idx`(`review_task_id`, `status`),
    UNIQUE INDEX `agent_runs_review_task_id_attempt_key`(`review_task_id`, `attempt`),
    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `agent_events` (
    `id` BIGINT NOT NULL AUTO_INCREMENT,
    `run_id` CHAR(36) NOT NULL,
    `sequence` INTEGER NOT NULL,
    `type` ENUM('RUN_STARTED', 'RUN_COMPLETED', 'RUN_FAILED', 'STEP_STARTED', 'STEP_COMPLETED', 'LLM_REQUESTED', 'LLM_RESPONDED', 'TOOL_CALLED', 'TOOL_COMPLETED', 'TOOL_FAILED', 'CHECKPOINT_SAVED') NOT NULL,
    `step` INTEGER NULL,
    `payload` JSON NULL,
    `created_at` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),

    INDEX `agent_events_run_id_id_idx`(`run_id`, `id`),
    UNIQUE INDEX `agent_events_run_id_sequence_key`(`run_id`, `sequence`),
    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `review_reports` (
    `id` CHAR(36) NOT NULL,
    `review_task_id` CHAR(36) NOT NULL,
    `run_id` CHAR(36) NOT NULL,
    `summary` TEXT NOT NULL,
    `overall_score` INTEGER NOT NULL,
    `finding_count` INTEGER NOT NULL DEFAULT 0,
    `model` VARCHAR(100) NULL,
    `prompt_tokens` INTEGER NOT NULL DEFAULT 0,
    `completion_tokens` INTEGER NOT NULL DEFAULT 0,
    `estimated_cost` DECIMAL(12, 6) NOT NULL DEFAULT 0,
    `created_at` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),

    UNIQUE INDEX `review_reports_run_id_key`(`run_id`),
    INDEX `review_reports_review_task_id_created_at_idx`(`review_task_id`, `created_at`),
    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `review_findings` (
    `id` CHAR(36) NOT NULL,
    `report_id` CHAR(36) NOT NULL,
    `severity` ENUM('INFO', 'LOW', 'MEDIUM', 'HIGH', 'CRITICAL') NOT NULL,
    `category` ENUM('SECURITY', 'BUG', 'PERFORMANCE', 'QUALITY', 'MAINTAINABILITY') NOT NULL,
    `title` VARCHAR(255) NOT NULL,
    `description` TEXT NOT NULL,
    `file_path` VARCHAR(1024) NOT NULL,
    `start_line` INTEGER NULL,
    `end_line` INTEGER NULL,
    `code_snippet` TEXT NULL,
    `suggestion` TEXT NULL,
    `rule_id` VARCHAR(100) NULL,
    `confidence` DECIMAL(5, 4) NOT NULL,
    `evidence` JSON NULL,
    `created_at` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),

    INDEX `review_findings_report_id_severity_idx`(`report_id`, `severity`),
    INDEX `review_findings_category_idx`(`category`),
    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- AddForeignKey
ALTER TABLE `review_tasks` ADD CONSTRAINT `review_tasks_user_id_fkey` FOREIGN KEY (`user_id`) REFERENCES `users`(`id`) ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `agent_runs` ADD CONSTRAINT `agent_runs_review_task_id_fkey` FOREIGN KEY (`review_task_id`) REFERENCES `review_tasks`(`id`) ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `agent_events` ADD CONSTRAINT `agent_events_run_id_fkey` FOREIGN KEY (`run_id`) REFERENCES `agent_runs`(`id`) ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `review_reports` ADD CONSTRAINT `review_reports_review_task_id_fkey` FOREIGN KEY (`review_task_id`) REFERENCES `review_tasks`(`id`) ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `review_reports` ADD CONSTRAINT `review_reports_run_id_fkey` FOREIGN KEY (`run_id`) REFERENCES `agent_runs`(`id`) ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `review_findings` ADD CONSTRAINT `review_findings_report_id_fkey` FOREIGN KEY (`report_id`) REFERENCES `review_reports`(`id`) ON DELETE CASCADE ON UPDATE CASCADE;
