const C3 = self.C3;
self.C3_GetObjectRefTable = function () {
	return [
		C3.Plugins.Sprite,
		C3.Plugins.Touch,
		C3.Plugins.Audio,
		C3.Plugins.Touch.Cnds.OnTouchObject,
		C3.Plugins.Sprite.Acts.SetVisible,
		C3.Plugins.Audio.Acts.PlayByName,
		C3.Plugins.Sprite.Cnds.IsVisible,
		C3.Plugins.System.Acts.Wait,
		C3.Plugins.Audio.Acts.Play
	];
};
self.C3_JsPropNameTable = [
	{Fondo: 0},
	{Pino: 0},
	{Rio: 0},
	{Copo: 0},
	{Tronco: 0},
	{Nieve: 0},
	{Cueva: 0},
	{Zorro: 0},
	{Touch: 0},
	{Caribu: 0},
	{Lobo: 0},
	{Ardilla: 0},
	{Castor: 0},
	{Oso: 0},
	{Audio: 0}
];

self.InstanceType = {
	Fondo: class extends self.ISpriteInstance {},
	Pino: class extends self.ISpriteInstance {},
	Rio: class extends self.ISpriteInstance {},
	Copo: class extends self.ISpriteInstance {},
	Tronco: class extends self.ISpriteInstance {},
	Nieve: class extends self.ISpriteInstance {},
	Cueva: class extends self.ISpriteInstance {},
	Zorro: class extends self.ISpriteInstance {},
	Touch: class extends self.IInstance {},
	Caribu: class extends self.ISpriteInstance {},
	Lobo: class extends self.ISpriteInstance {},
	Ardilla: class extends self.ISpriteInstance {},
	Castor: class extends self.ISpriteInstance {},
	Oso: class extends self.ISpriteInstance {},
	Audio: class extends self.IInstance {}
}