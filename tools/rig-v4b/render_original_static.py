"""Unchanged original high surface in the exact same studio as the new sample."""
import bpy,sys
from pathlib import Path
sys.path.insert(0,str(Path(__file__).resolve().parent))
from common import *
bpy.ops.wm.open_mainfile(filepath=str(WORK/'high_apose.blend'))
for obj in bpy.context.scene.objects:
    if obj.type=='MESH':obj.hide_render=obj.name!='HighSource'
render_views('00-original',('front','side','threequarter'))
