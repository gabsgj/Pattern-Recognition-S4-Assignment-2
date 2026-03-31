import os
import shutil
import subprocess
import stat
import time

def remove_readonly(func, path, excinfo):
    try:
        os.chmod(path, stat.S_IWRITE)
        func(path)
    except Exception:
        pass

def update_repo(target_dir, repo_url):
    temp_dir = target_dir + "_temp_update"
    
    # Clean up any leftover temp directories
    if os.path.exists(temp_dir):
        shutil.rmtree(temp_dir, onerror=remove_readonly)
    
    print(f"Fetching latest for {os.path.basename(target_dir)}")
    print(f"  -> Source: {repo_url}")
    
    # Clone the latest version into a temporary folder
    res = subprocess.run(['git', 'clone', repo_url, temp_dir], capture_output=True, text=True)
    
    if res.returncode == 0 and os.path.exists(temp_dir):
        # Remove .git from the temp dir
        git_dir = os.path.join(temp_dir, '.git')
        if os.path.exists(git_dir):
            shutil.rmtree(git_dir, onerror=remove_readonly)
        
        # Copy newly downloaded files into the target folder, overwriting existing files
        try:
            shutil.copytree(temp_dir, target_dir, dirs_exist_ok=True)
            print("  -> Successfully updated.\n")
        except Exception as e:
            print(f"  -> Error while copying files: {e}\n")
        finally:
            # Clean up the temporary folder
            shutil.rmtree(temp_dir, onerror=remove_readonly)
    else:
        print(f"  -> Failed to fetch updates. {res.stderr.strip()}\n")

def main():
    base_dir = os.getcwd()
    print("Starting update process for all repositories...\n" + "-"*50)
    
    # Find all directories that contain a .repo_info file
    for entry in os.listdir(base_dir):
        d_path = os.path.join(base_dir, entry)
        
        # Skip files, hidden directories, temp files, and python caches
        if not os.path.isdir(d_path) or entry.startswith('.') or entry == '__pycache__' or entry.endswith('_temp_update'):
            continue
            
        repo_info_path = os.path.join(d_path, '.repo_info')
        if os.path.exists(repo_info_path):
            with open(repo_info_path, 'r', encoding='utf-8') as f:
                repo_url = f.read().strip()
                
            if repo_url:
                update_repo(d_path, repo_url)

    print("-" * 50 + "\nUpdate process complete.")

if __name__ == '__main__':
    main()
