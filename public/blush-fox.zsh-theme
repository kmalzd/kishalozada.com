# Blush Fox, adapted from the Oh My Zsh Fox theme.
# https://github.com/ohmyzsh/ohmyzsh/blob/master/themes/fox.zsh-theme
#
# MIT License
#
# Copyright (c) 2009-2026 Robby Russell and contributors (https://github.com/ohmyzsh/ohmyzsh/contributors)
#
# Permission is hereby granted, free of charge, to any person obtaining a copy
# of this software and associated documentation files (the "Software"), to deal
# in the Software without restriction, including without limitation the rights
# to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
# copies of the Software, and to permit persons to whom the Software is
# furnished to do so, subject to the following conditions:
#
# The above copyright notice and this permission notice shall be included in all
# copies or substantial portions of the Software.
#
# THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
# IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
# FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
# AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
# LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
# OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
# SOFTWARE.

# Blush Fox prompt with the pink Coolors palette

PROMPT='%F{#d282a6}┌[%B%F{#e8b4bc}%n%f%b 🌸 %B%F{#f5e3e0}%M%f%b%F{#d282a6}]%F{#e8b4bc}-%F{#d282a6}(%B%F{#f5e3e0}%~%f%b%F{#d282a6})$(git_prompt_info)
%F{#d282a6}└>%f ✨ '

ZSH_THEME_GIT_PROMPT_PREFIX="%F{#d282a6}-[%f%b%F{#e8b4bc}🌿 %B%F{#f5e3e0}"
ZSH_THEME_GIT_PROMPT_SUFFIX="%f%b%F{#d282a6}]-%f"
ZSH_THEME_GIT_PROMPT_DIRTY=" %F{#bc8f8f}✗%f%b"
ZSH_THEME_GIT_PROMPT_CLEAN=" %F{#92a38f}✔%f%b"
