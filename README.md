git clone https://github.com/your-name/repo-a.git
cd repo-a

git remote add source https://github.com/OWNER/SOURCE-REPO.git

# 获取来源仓库的分支
git fetch source

# 基于来源分支创建新分支（替换两个分支名）
git switch --no-track -c 新分支名 source/来源分支名

# 推送到当前 Codespace 对应的目标仓库
git push -u origin 新分支名
