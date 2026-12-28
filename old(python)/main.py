# このpythonファイルはもともと作っていたコードで、ｈｔｍｌにしてみたいなと思い、
# Aiの支援によりjsファイルに変換しました。
# なのでこのファイルはもともとのコンセプトのようなものです。ジョークのつもりで作ったので、
# 命名規則には則ってないし、おそらくかなり見ずらいと思います。

import os
import random as rd

dir_path = "temp"

mode = "sample"

file = os.path.join(dir_path, mode)

Word_Library = []
Adjective_Library = []
End_Library = []

with open(file+"/WordLib.txt",encoding='utf-8') as f:
    l = f.readlines()
    for word in l:
        Word_Library.append(word.replace('\n', ''))

with open(file+"/AdjectiveLib.txt",encoding='utf-8') as f:
    l = f.readlines()
    for word in l:
        Adjective_Library.append(word.replace('\n', ''))

with open(file+"/EndLib.txt",encoding='utf-8') as f:
    l = f.readlines()
    for word in l:
        End_Library.append(word.replace('\n', ''))

def Gen(list,Wordrange,beginning_word="",end_word="",join_word="",adjective_lib=None,adjective_range=0,end_lib=None,end_range=0):
    Word = ""
    
    if adjective_range > 0 and adjective_lib != None:
        for i in range(adjective_range):
                Word += rd.choice(adjective_lib)

    for i in range(Wordrange):
        Word += rd.choice(list)

    if end_range > 0 and end_lib != None:
        for i in range(end_range):
                end_word += rd.choice(end_lib)

    Word = beginning_word + Word + end_word
    return Word

for i in range(5):
    Output = Gen(Word_Library,1,"","","",Adjective_Library,1,End_Library,rd.randint(0,1))
    Output = Output.replace("[Use]",Gen(Word_Library,1,"","","",Adjective_Library,0,End_Library,0))
    print(Output)