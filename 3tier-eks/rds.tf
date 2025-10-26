module "rds" {
  source = "terraform-aws-modules/rds/aws"

  identifier = "demo-mysql"
  engine     = "mysql"
  engine_version = "8.0"
  instance_class = "db.t3.micro"
  allocated_storage = 20

  db_name  = "appdb"
  username = "admin"
  password = "Admin123!"
  port     = 3306

  vpc_security_group_ids = [module.vpc.default_security_group_id]
  subnet_ids = module.vpc.database_subnets
  publicly_accessible = false
  skip_final_snapshot = true
}
