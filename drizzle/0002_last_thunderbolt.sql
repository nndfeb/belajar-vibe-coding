ALTER TABLE `users` ADD `token` varchar(255);--> statement-breakpoint
ALTER TABLE `users` ADD CONSTRAINT `users_token_unique` UNIQUE(`token`);