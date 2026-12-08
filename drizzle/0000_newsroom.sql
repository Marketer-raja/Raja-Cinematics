CREATE TABLE articles (slug TEXT PRIMARY KEY, data TEXT NOT NULL, status TEXT NOT NULL, publish_at TEXT NOT NULL, owner TEXT NOT NULL);
--> statement-breakpoint
CREATE INDEX publication ON articles(status,publish_at);
--> statement-breakpoint
CREATE VIRTUAL TABLE search_index USING fts5(slug UNINDEXED, content);
--> statement-breakpoint
CREATE TABLE subscribers(email TEXT PRIMARY KEY,created TEXT DEFAULT CURRENT_TIMESTAMP);
--> statement-breakpoint
CREATE TABLE bookmarks(user TEXT,slug TEXT,PRIMARY KEY(user,slug));
--> statement-breakpoint
CREATE TABLE views(slug TEXT,day TEXT,total INTEGER DEFAULT 0,PRIMARY KEY(slug,day));
--> statement-breakpoint
CREATE TABLE settings(name TEXT PRIMARY KEY,value TEXT NOT NULL);
--> statement-breakpoint
CREATE TABLE roles(user TEXT PRIMARY KEY,role TEXT NOT NULL);
--> statement-breakpoint
CREATE TABLE revisions(id INTEGER PRIMARY KEY,slug TEXT,data TEXT,actor TEXT,created TEXT DEFAULT CURRENT_TIMESTAMP);
--> statement-breakpoint
CREATE TABLE media(id TEXT PRIMARY KEY,meta TEXT,created TEXT DEFAULT CURRENT_TIMESTAMP);
--> statement-breakpoint
CREATE TABLE audit(id INTEGER PRIMARY KEY,action TEXT,actor TEXT,created TEXT DEFAULT CURRENT_TIMESTAMP);
--> statement-breakpoint
CREATE TABLE updates(id INTEGER PRIMARY KEY,event TEXT,body TEXT,created TEXT DEFAULT CURRENT_TIMESTAMP);
--> statement-breakpoint
CREATE TABLE rate_limits(client TEXT,minute INTEGER,hits INTEGER,PRIMARY KEY(client,minute));
