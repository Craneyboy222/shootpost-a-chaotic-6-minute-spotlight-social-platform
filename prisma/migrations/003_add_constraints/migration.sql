/* Constraints migration */

ALTER TABLE friends ADD CONSTRAINT unique_friendship UNIQUE(user_id, friend_id);
ALTER TABLE posts ADD CONSTRAINT spotlight_time CHECK (spotlight_end > created_at);
ALTER TABLE comments ADD CONSTRAINT non_empty_content CHECK (char_length(trim(content)) > 0);